// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/dax-en-excel/all-y-removefilters": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que pones las medidas Ventas y Participación canal en el resumen por country (país). ¿Qué porcentaje sale en Mexico y en Spain?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Mexico vende 800, Spain 400 y el total es 1200.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "país",
                  "resaltada": false
                },
                {
                  "nombre": "Ventas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  },
                  {
                    "resaltada": false,
                    "valor": "800"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "1200"
                  }
                ]
              ],
              "nombre": "por país"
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
            "children": [
              {
                "type": "text",
                "value": "ALL"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", como filtro de CALCULATE, quita los filtros de una columna:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "CALCULATE([medida], ALL(tabla[columna]))",
          "language": "dax",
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
                    "value": "Quita solo los de esa columna. Los demás filtros de la celda siguen puestos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si le das una tabla entera, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "ALL(tabla)"
                  },
                  {
                    "type": "text",
                    "value": ", quita todos los filtros que llegan a esa tabla, también los que vienen de las tablas relacionadas."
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
            "children": [
              {
                "type": "text",
                "value": "REMOVEFILTERS"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " hace lo mismo como filtro de CALCULATE, y su nombre lo dice más claro: quitar filtros. En Excel solo está en las versiones recientes. ALL funciona en todas, y por eso es el que usarás aquí."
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
                "value": "La participación es la parte del total que le toca a cada uno."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX». channel es el canal:"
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
              "code": "Participación canal := DIVIDE([Ventas], CALCULATE([Ventas], ALL(tSales[channel])))",
              "language": "dax",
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
                        "value": "Arriba va [Ventas], con los filtros de la celda."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abajo va [Ventas] sin el filtro de canal."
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcadas channel, Ventas y Participación canal. Quita la marca de Ventas grandes:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel, Ventas y Participación canal. Ventas grandes no está marcada. Abajo, Filas tiene channel y Valores, Ventas y Participación canal.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ channel",
                    "☑ fx Ventas",
                    "☐ fx Ventas grandes",
                    "☑ fx Participación canal"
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
                  "valor": "channel"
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
                  "valor": [
                    "Ventas",
                    "Participación canal"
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
                        "value": "En la columna nueva saldrán números con muchos decimales, como 0.6667. Haz clic con el botón derecho en C4, elige Formato de número (Number Format), después Porcentaje (Percentage), con 2 decimales, y confirma (Aceptar, OK). El formato vale solo para esta tabla dinámica."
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
        "id": "analisis-de-datos/excel/dax-en-excel/all-y-removefilters/1",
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
              "descripcion": "La hoja Canales. Online, 800 y 66.67 %. Store, 400 y 33.33 %. Total general, 1200 y 100 %.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Ventas"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Participación canal"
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
                        "selected": false,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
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
                        "value": "400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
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
                        "value": "1200"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "100.00%"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "0.666666666666667"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
              "descripcion": "Online, 800 entre 1200, 66.67 %. Store, 400 entre 1200, 33.33 %. Total, 1200 entre 1200, 100 %. La columna abajo está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "canal",
                      "resaltada": false
                    },
                    {
                      "nombre": "arriba",
                      "resaltada": false
                    },
                    {
                      "nombre": "abajo",
                      "resaltada": true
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
                        "valor": "Online"
                      },
                      {
                        "resaltada": false,
                        "valor": "800"
                      },
                      {
                        "resaltada": true,
                        "valor": "1200"
                      },
                      {
                        "resaltada": false,
                        "valor": "66.67 %"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Store"
                      },
                      {
                        "resaltada": false,
                        "valor": "400"
                      },
                      {
                        "resaltada": true,
                        "valor": "1200"
                      },
                      {
                        "resaltada": false,
                        "valor": "33.33 %"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "total"
                      },
                      {
                        "resaltada": false,
                        "valor": "1200"
                      },
                      {
                        "resaltada": true,
                        "valor": "1200"
                      },
                      {
                        "resaltada": false,
                        "valor": "100 %"
                      }
                    ]
                  ],
                  "nombre": "cada división"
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
                        "value": "Arriba cambia en cada fila, como siempre."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abajo es 1200 en todas, porque ALL ha quitado el filtro del canal. No es 2100, porque el filtro del estado está escrito dentro de la medida Ventas y se pone siempre."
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
                "value": "Mostrar valores como, en la tabla dinámica, da los mismos porcentajes. La medida tiene dos ventajas: eliges qué filtro se quita y puedes usarla dentro de otra."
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
        "titulo": "Participación de canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos granjas apuntan sus huevos en la tabla tHuevos de un modelo. La medida Huevos suma la columna cantidad."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro anotaciones. Norte en mayo, 30. Sur en mayo, 10. Norte en junio, 20. Sur en junio, 40. La medida Huevos da la suma de cantidad y la medida Parte, la parte de cada granja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "granja",
                  "resaltada": false
                },
                {
                  "nombre": "mes",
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
                    "valor": "Norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "mayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "mayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "tHuevos"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Huevos"
                  },
                  {
                    "resaltada": false,
                    "valor": "la suma de cantidad"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Parte"
                  },
                  {
                    "resaltada": false,
                    "valor": "la parte de cada granja"
                  }
                ]
              ],
              "nombre": "medidas"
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
                    "value": "Escribe Parte, con la parte que aporta cada granja."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Pones granja en Filas. ¿Qué da en cada una?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Filtras el resumen en mayo. ¿Qué da ahora?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué daría en mayo con "
                  },
                  {
                    "type": "inlineCode",
                    "value": "ALL(tHuevos)"
                  },
                  {
                    "type": "text",
                    "value": "?"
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
    "ensena": "all",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar "
          },
          {
            "type": "inlineCode",
            "value": "ALL(tSales)"
          },
          {
            "type": "text",
            "value": " cuando solo querías quitar el canal. Mientras no hay más filtros, sale lo mismo. Con el resumen filtrado en enero, ya no. En la figura, «quita canal» usa "
          },
          {
            "type": "inlineCode",
            "value": "ALL(tSales[channel])"
          },
          {
            "type": "text",
            "value": " y «quita todo», "
          },
          {
            "type": "inlineCode",
            "value": "ALL(tSales)"
          },
          {
            "type": "text",
            "value": ":"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el resumen filtrado en enero. Quitando solo el canal, Online da 40 %, Store 60 % y el total 100 %. Quitando todos los filtros de tSales, Online da 16.67 %, Store 25 % y el total 41.67 %. Esta última columna está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "canal",
                  "resaltada": false
                },
                {
                  "nombre": "quita canal",
                  "resaltada": false
                },
                {
                  "nombre": "quita todo",
                  "resaltada": true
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
                    "valor": "40.00 %"
                  },
                  {
                    "resaltada": true,
                    "valor": "16.67 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "60.00 %"
                  },
                  {
                    "resaltada": true,
                    "valor": "25.00 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "100.00 %"
                  },
                  {
                    "resaltada": true,
                    "valor": "41.67 %"
                  }
                ]
              ],
              "nombre": "solo enero"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En enero se vendieron 200 en Online y 300 en la tienda. La primera columna divide entre 500, lo de enero. La segunda ha quitado también el filtro del mes y divide entre 1200, las ventas completadas de todo el año. Si el total no llega a 100 %, has quitado un filtro de más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/all-y-removefilters",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "ALL le dice a una cuenta que olvide un filtro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la cocina de una fiesta hay 3 personas. Para decir «aquí está el 27 % de la gente» no basta con mirar la cocina: también hay que contar a los de toda la casa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la cocina hay 3 de 11 personas, el 27 %. En el jardín, 8 de 11, el 73 %. La columna en total está resaltada y vale 11 en los dos sitios.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
                  "resaltada": false
                },
                {
                  "nombre": "aquí",
                  "resaltada": false
                },
                {
                  "nombre": "en total",
                  "resaltada": true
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
                    "valor": "cocina"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "11"
                  },
                  {
                    "resaltada": false,
                    "valor": "27 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jardín"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": true,
                    "valor": "11"
                  },
                  {
                    "resaltada": false,
                    "valor": "73 %"
                  }
                ]
              ],
              "nombre": "la fiesta"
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
            "value": "A escribir una medida que dice qué parte del total aporta cada fila."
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
            "value": "Online vendió 800 y la tienda, 400. ¿Qué parte de las ventas es cada una? Para Online hay que dividir 800 entre 1200. Pero en la celda de Online la medida solo ve los pedidos de Online: el 1200 no está ahí."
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
            "value": "Para saber qué parte eres, alguien tiene que mirar el conjunto. Quita justo el filtro que te lo tapa."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/en-us/dax/all-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/calculate",
      "analisis-de-datos/excel/dax-en-excel/divide"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "100 % en los dos. En la celda de Mexico no hay ningún filtro de canal que quitar, y el del país sigue puesto. Divide 800 entre 800. Para repartir por país hace falta otra medida, que quite el filtro del país:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Participación país := DIVIDE([Ventas], CALCULATE([Ventas], ALL(tCustomers[country])))",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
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
                    "value": "Parte := DIVIDE([Huevos], CALCULATE([Huevos], ALL(tHuevos[granja])))"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Norte, 50 %: 50 de 100. Sur, 50 %."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Norte, 75 %: 30 de 40. Sur, 25 %: 10 de 40. El filtro de mayo sigue puesto."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Norte, 30 %, y Sur, 10 %. Dividiría entre los 100 huevos de los dos meses."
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
      "ALL",
      "REMOVEFILTERS"
    ],
    "titulo": "ALL y REMOVEFILTERS"
  },
  "analisis-de-datos/excel/dax-en-excel/calculate": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que pones las medidas Importe total y Ventas en un resumen por country (país). ¿Qué da Ventas en cada fila?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Mexico tiene 800 completados y 600 cancelados. Spain, 400 completados. En blanco, 300 pendientes.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "país",
                  "resaltada": false
                },
                {
                  "nombre": "estado",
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
                    "valor": "Mexico"
                  },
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
                    "resaltada": false,
                    "valor": "Mexico"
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
                    "resaltada": false,
                    "valor": "Spain"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(en blanco)"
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
              "nombre": "importes por país y estado"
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
            "children": [
              {
                "type": "text",
                "value": "CALCULATE"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " calcula una medida después de cambiar el contexto de filtro. El primer argumento es lo que se calcula. Los demás son los filtros:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "CALCULATE([medida], filtro)",
          "language": "dax",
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
                    "value": "Si la celda no filtra esa columna, el filtro nuevo se añade a los que ya había."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si la celda ya filtra esa columna, el filtro nuevo ocupa el lugar del anterior."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Puedes poner varios filtros separados por comas. Se tienen que cumplir todos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un texto va entre comillas, como en las fórmulas de la hoja."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:"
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
              "code": "Ventas := CALCULATE([Importe total], tSales[status] = \"completed\")",
              "language": "dax",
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
                        "value": "El primer argumento, [Importe total], es la medida que se calcula."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El segundo es el filtro. Pide que status (estado) sea completed (completado)."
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcada channel (canal) y quita la marca de todas las medidas. Después marca Importe total y Ventas, en ese orden:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel, Importe total y Ventas. Pedidos y Compradores no están marcadas. Abajo, Filas tiene channel y Valores, Importe total y Ventas.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ channel",
                    "☑ fx Importe total",
                    "☐ fx Pedidos",
                    "☐ fx Compradores",
                    "☑ fx Ventas"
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
                  "valor": "channel"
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
                  "valor": [
                    "Importe total",
                    "Ventas"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/calculate/1",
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
              "descripcion": "La hoja Canales. Online, 1400 y 800. Store, 700 y 400. Total general, 2100 y 1200.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Importe total"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ventas"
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
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "800"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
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
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "800"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "La celda de Ventas en Online tiene ahora dos filtros: el canal, que viene de la fila, y el estado, que viene de la medida. Quedan cuatro de sus cinco pedidos:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Los pedidos de Online. 101, completado, 200. 103, cancelado, 600. 104, completado, 300. 106, completado, 200. 108, completado, 100. Están resaltados los cuatro completados.",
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
                  "nombre": "pedidos Online"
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
                        "value": "Online: 200 + 300 + 200 + 100 = 800. Queda fuera el 103, que está cancelado."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Store: 300 + 100 = 400. Queda fuera el 107, que está pendiente."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Total: 1200. La columna Importe total no ha cambiado."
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
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ventas completadas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una escuela de idiomas tiene en su modelo la tabla tCursos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro cursos. Inglés por la mañana, 10 alumnos. Inglés por la tarde, 14. Francés por la mañana, 6. Francés por la tarde, 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "idioma",
                  "resaltada": false
                },
                {
                  "nombre": "turno",
                  "resaltada": false
                },
                {
                  "nombre": "alumnos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "inglés"
                  },
                  {
                    "resaltada": false,
                    "valor": "mañana"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "inglés"
                  },
                  {
                    "resaltada": false,
                    "valor": "tarde"
                  },
                  {
                    "resaltada": false,
                    "valor": "14"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "francés"
                  },
                  {
                    "resaltada": false,
                    "valor": "mañana"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "francés"
                  },
                  {
                    "resaltada": false,
                    "valor": "tarde"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "tCursos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "Total alumnos da la suma de la columna alumnos y ya está hecha. Tarde da los del turno de tarde.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Total alumnos"
                  },
                  {
                    "resaltada": false,
                    "valor": "la suma de alumnos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Tarde"
                  },
                  {
                    "resaltada": false,
                    "valor": "los de la tarde"
                  }
                ]
              ],
              "nombre": "dos medidas"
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
                    "value": "La medida Total alumnos ya está hecha. Escribe Tarde a partir de ella."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Pones idioma en Filas. ¿Qué dan las dos medidas en cada fila y en el total?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Ahora pones turno en Filas. ¿Qué da Tarde en la fila mañana?"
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
    "ensena": "calculate",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner en Filas la misma columna que filtra la medida. Con status en Filas sale esto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En cancelled, Importe total da 600 y Ventas 1200. En completed, 1200 y 1200. En pending, 300 y 1200. En el total, 2100 y 1200. La columna Ventas está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "estado",
                  "resaltada": false
                },
                {
                  "nombre": "Importe total",
                  "resaltada": false
                },
                {
                  "nombre": "Ventas",
                  "resaltada": true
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
                  },
                  {
                    "resaltada": true,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "1200"
                  },
                  {
                    "resaltada": true,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pending"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  },
                  {
                    "resaltada": true,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "2100"
                  },
                  {
                    "resaltada": true,
                    "valor": "1200"
                  }
                ]
              ],
              "nombre": "por estado"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Parece que hay 1200 cancelados. No es así: la fila pide cancelled, pero el filtro de la medida ocupa su lugar y pide completed. Todas las celdas cuentan lo mismo. Para repartir por estado, usa la medida Importe total, que no lleva ese filtro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/calculate",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "CALCULATE repite una cuenta con un filtro cambiado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Estás en una fiesta. En cada sitio preguntas primero «¿cuántos son?» y después «¿cuántos son, contando solo a los niños?». La segunda pregunta lleva su propia condición, y además sigue valiendo el sitio donde estás."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la cocina, 3 personas y 1 niño. En el jardín, 8 y 6. En toda la casa, 11 y 7. La columna solo niños está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
                  "resaltada": false
                },
                {
                  "nombre": "todos",
                  "resaltada": false
                },
                {
                  "nombre": "solo niños",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "cocina"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jardín"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "toda la casa"
                  },
                  {
                    "resaltada": false,
                    "valor": "11"
                  },
                  {
                    "resaltada": true,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "dos preguntas"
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
            "value": "A escribir una medida que solo tiene en cuenta las filas que cumplen una condición, sin filtrar toda la tabla dinámica."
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
            "value": "La medida Importe total suma también los pedidos cancelados y los pendientes. Quieres ver al lado, en el mismo resumen, solo lo completado. Si filtras la tabla dinámica por estado, cambian las dos columnas y ya no puedes comparar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La condición tiene que ir dentro de una sola medida."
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
            "value": "La celda dice dónde estás. CALCULATE dice qué condición quieres cambiar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/calculate-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mexico, 800. Spain, 400. En (en blanco) la celda queda vacía: su único pedido está pendiente, y con el filtro no queda ninguna fila que sumar. El total es 1200."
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
                    "value": "Tarde := CALCULATE([Total alumnos], tCursos[turno] = \"tarde\")"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "francés, 10 en total y 4 por la tarde. inglés, 24 y 14. En la última fila, 34 y 18."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sale 18. El filtro de la medida, tarde, ocupa el lugar del filtro de la fila, mañana. Salen los alumnos de la tarde de todos los idiomas."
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
      "CALCULATE"
    ],
    "titulo": "CALCULATE"
  },
  "analisis-de-datos/excel/dax-en-excel/columnas-calculadas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que añades a tSales otra columna, llamada talla, con esta fórmula:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=IF(tSales[amount] >= 300, \"grande\", \"normal\")",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Los importes de los ocho pedidos. 101, 200. 102, 300. 103, 600. 104, 300. 105, 100. 106, 200. 107, 300. 108, 100.",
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
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "importes de tSales"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Después haces una tabla dinámica del modelo con la columna y la medida Importe total:"
          }
        ],
        "tipo": "texto"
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
          "descripcion": "El panel Campos de tabla dinámica, recortado. En tSales están marcadas la columna talla y la medida Importe total. Filas tiene talla y Valores tiene Importe total.",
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
              "elegido": "Todos",
              "en": "Pane tabs",
              "es": "Pestañas del panel",
              "id": "pestanas-del-panel",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Activo",
                "Todos"
              ]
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
                "▾ tSales",
                "☑ talla",
                "☑ fx Importe total"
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
              "valor": "talla"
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
              "valor": "Importe total"
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué filas salen y cuánto suma cada una? ¿Podrías poner la medida Importe total en Filas?"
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
                "value": "columna calculada del modelo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (calculated column) es una columna que añades a una tabla del modelo de datos con una sola fórmula de DAX. Excel la calcula en cada fila de esa tabla y guarda los resultados en el modelo."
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
                    "value": "La fórmula se escribe una vez y vale para todas las filas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La hoja no cambia. La columna nueva solo está en el modelo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Los resultados se recalculan cuando cambian los datos, no cuando cambias los campos del resumen."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Como cada fila tiene su valor, puede ir también en Filas, en Columnas o en Filtros. Una medida solo puede ir en Valores."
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
                        "value": "En modelo.xlsx, pulsa Power Pivot > Administrar (Manage). Abajo, haz clic en la pestaña tSales."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Ve hasta la última columna, a la derecha del todo. Está vacía y se llama Agregar columna (Add Column). Haz clic en su primera casilla."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula en la barra de fórmulas y pulsa Entrar:"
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
              "code": "=tSales[quantity] * tSales[unit_price]",
              "language": "dax",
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
                        "type": "inlineCode",
                        "value": "tSales[quantity]"
                      },
                      {
                        "type": "text",
                        "value": " es la cantidad de unidades del pedido."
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
                        "value": "tSales[unit_price]"
                      },
                      {
                        "type": "text",
                        "value": " es el precio de cada unidad."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Aquí no hay nombre ni "
                      },
                      {
                        "type": "inlineCode",
                        "value": ":="
                      },
                      {
                        "type": "text",
                        "value": ". La fórmula empieza por "
                      },
                      {
                        "type": "inlineCode",
                        "value": "="
                      },
                      {
                        "type": "text",
                        "value": ", y el nombre se pone aparte."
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
                        "value": "La columna se rellena entera y se llama Columna calculada 1 (Calculated Column 1). Haz doble clic en ese nombre, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "importe_linea"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/dax-en-excel/columnas-calculadas/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con los ocho pedidos de tSales y la columna nueva, importe_linea. En orden, 2 por 100, 200. 1 por 300, 300. 2 por 300, 600. 3 por 100, 300. 2 por 50, 100. 4 por 50, 200. 1 por 300, 300. 2 por 50, 100. En la barra de fórmulas está =tSales[quantity] * tSales[unit_price].",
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
                    "nombre": "importe_linea",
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
                  "valor": "Power Pivot para Excel"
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
                    "Diseñar",
                    "Avanzadas"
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
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "=tSales[quantity] * tSales[unit_price]"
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
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tSales",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers",
                    "tProducts",
                    "tCalendar"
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
                "value": "La figura muestra solo las dos columnas que usa la fórmula y la nueva."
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
                        "value": "En la primera fila, 2 unidades a 100 son 200. En la segunda, 1 a 300 son 300. Cada fila usa sus propios números."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Los ocho resultados son los mismos que ya tenía la columna amount (importe). Así compruebas que la fórmula está bien."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la hoja de ventas (Sales) no ha aparecido nada. En el panel de una tabla dinámica del modelo, en cambio, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "importe_linea"
                      },
                      {
                        "type": "text",
                        "value": " sale entre las columnas de tSales."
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
                "value": "Cierra la ventana de Power Pivot y guarda el libro."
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
            "value": "Un taller tiene en su modelo la tabla tTrabajos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres trabajos. Frenos, 2 horas y 40 en piezas. Luces, 1 hora y 15 en piezas. Motor, 6 horas y 120 en piezas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "trabajo",
                  "resaltada": false
                },
                {
                  "nombre": "horas",
                  "resaltada": false
                },
                {
                  "nombre": "piezas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "frenos"
                  },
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
                    "valor": "luces"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "motor"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "120"
                  }
                ]
              ],
              "nombre": "tTrabajos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada hora de trabajo se cobra a 20. Las piezas ya están en dinero."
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
                    "value": "Escribe la fórmula de una columna que dé lo que se cobra por cada trabajo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué valor sale en cada fila?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Quieres un resumen con las filas «corto», hasta 2 horas, y «largo». ¿Columna o medida? Escríbela."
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
    "ensena": "columna-calculada-del-modelo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la fórmula como en una tabla de la hoja, con la arroba:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=[@quantity] * [@unit_price]",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja, "
          },
          {
            "type": "inlineCode",
            "value": "@"
          },
          {
            "type": "text",
            "value": " significa «esta fila». DAX no usa ese signo y Power Pivot no acepta la fórmula. Quita las arrobas y pon delante el nombre de la tabla: tSales[quantity]."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/columnas-calculadas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una columna calculada del modelo añade un dato a cada fila, hecho con los datos que la fila ya tiene."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Es como tomar una lista de la compra y escribir a lápiz, al margen, cuánto cuesta cada línea. La lista original no cambia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres líneas. Arroz, 2 kilos a 3, al margen 6. Papas, 5 kilos a 2, al margen 10. Queso, 1 kilo a 9, al margen 9. La columna margen está resaltada.",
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
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "margen",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "arroz"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "papas"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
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
                    "valor": "queso"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ]
              ],
              "nombre": "lista de la compra"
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
            "value": "Los resultados ocupan sitio en el libro, y más cuantas más filas tiene la tabla. El total de importe_linea también se puede sacar con una medida, sin guardar la columna. Lo harás más adelante, en este mismo grupo de fichas."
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
            "value": "A añadir a una tabla del modelo una columna que se rellena sola con una fórmula."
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
            "value": "En tSales, la tabla de ventas, el importe de cada pedido ya viene hecho. Muchas listas no lo traen: solo dicen cuántas unidades se pidieron y a qué precio. Te falta un dato en cada fila, y no quieres tocar la hoja, porque es la que otras personas rellenan."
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
            "value": "¿Quieres agrupar o filtrar por ese dato? Columna. ¿Solo quieres verlo sumado? Medida."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculated-columns-in-power-pivot",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/medida",
      "analisis-de-datos/excel/tablas-de-excel/columna-calculada-y"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos filas. grande suma 1500: 300 + 600 + 300 + 300. normal suma 600: 200 + 100 + 200 + 100."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La medida Importe total no puede ir en Filas, porque no guarda un valor en cada pedido. Solo existe cuando hay un grupo que sumar."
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
                    "value": "=tTrabajos[horas] * 20 + tTrabajos[piezas]"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "frenos, 80: 2 × 20 + 40. luces, 35: 1 × 20 + 15. motor, 240: 6 × 20 + 120."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una columna, porque va en Filas. frenos y luces son cortos; motor, largo."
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
          "code": "=IF(tTrabajos[horas] <= 2, \"corto\", \"largo\")",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "columna calculada del modelo",
      "columnas calculadas del modelo"
    ],
    "titulo": "Columna calculada del modelo"
  },
  "analisis-de-datos/excel/dax-en-excel/contexto-de-fila": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que añades a tSales estas dos columnas. ¿Qué sale en la fila del pedido 106?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=SUM(tSales[quantity])\n=tSales[quantity] / SUM(tSales[quantity])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Las unidades de los ocho pedidos. 101, 2. 102, 1. 103, 2. 104, 3. 105, 2. 106, 4. 107, 1. 108, 2.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "quantity",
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
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "unidades de cada pedido"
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
                "value": "contexto de fila"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (row context) es la fila que se está calculando. En una columna calculada del modelo, DAX hace la cuenta una vez por fila, y cada vez mira solo una."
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
                    "value": "El nombre de una columna sin ninguna función alrededor, como tSales[amount], da el valor de esa fila."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una función que resume, como "
                  },
                  {
                    "type": "inlineCode",
                    "value": "SUM(tSales[amount])"
                  },
                  {
                    "type": "text",
                    "value": ", no se fija en la fila. En una columna calculada suma la columna entera, y da lo mismo en todas las filas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En una medida no hay, de entrada, contexto de fila. Una medida da un número para un grupo de filas de la tabla, y ninguna de ellas es «la de ahora»."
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
                "value": "Quieres saber cuánto pesa cada pedido en el total de ventas. Un pedido de 200 sobre un total de 2100 pesa 200 ÷ 2100."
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
                        "value": "En modelo.xlsx, pulsa Power Pivot > Administrar (Manage) y haz clic abajo en la pestaña tSales, la tabla de ventas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en la primera casilla de Agregar columna (Add Column), la última de la derecha. Escribe esta fórmula y pulsa Entrar. amount es el importe:"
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
              "code": "=tSales[amount] / SUM(tSales[amount])",
              "language": "dax",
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
                        "value": "Haz doble clic en el nombre de la columna nueva, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "parte"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/dax-en-excel/contexto-de-fila/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con los ocho pedidos y la columna parte. 101, 200 y 0.0952. 102, 300 y 0.1429. 103, 600 y 0.2857. 104, 300 y 0.1429. 105, 100 y 0.0476. 106, 200 y 0.0952. 107, 300 y 0.1429. 108, 100 y 0.0476.",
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
                    "elegida": false,
                    "nombre": "parte",
                    "tipo": "texto"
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
                      "valor": "0.0952"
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
                      "valor": "0.1429"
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
                      "valor": "0.2857"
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
                      "valor": "0.1429"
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
                      "valor": "0.0476"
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
                      "valor": "0.0952"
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
                      "valor": "0.1429"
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
                      "valor": "0.0476"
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
                  "valor": "Power Pivot para Excel"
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
                    "Diseñar",
                    "Avanzadas"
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
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "=tSales[amount] / SUM(tSales[amount])"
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
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tSales",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers",
                    "tProducts",
                    "tCalendar"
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
                "value": "La figura muestra 3 columnas y cuatro decimales. Power Pivot puede enseñar más."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La misma fórmula tiene una mitad que cambia y otra que no:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "En el pedido 101 se divide 200 entre 2100 y sale 0.0952. En el 103, 600 entre 2100 y sale 0.2857. En el 105, 100 entre 2100 y sale 0.0476. La columna arriba está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "pedido",
                      "resaltada": false
                    },
                    {
                      "nombre": "arriba",
                      "resaltada": true
                    },
                    {
                      "nombre": "abajo",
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
                        "valor": "101"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      },
                      {
                        "resaltada": false,
                        "valor": "2100"
                      },
                      {
                        "resaltada": false,
                        "valor": "0.0952"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "103"
                      },
                      {
                        "resaltada": true,
                        "valor": "600"
                      },
                      {
                        "resaltada": false,
                        "valor": "2100"
                      },
                      {
                        "resaltada": false,
                        "valor": "0.2857"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "105"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      },
                      {
                        "resaltada": false,
                        "valor": "2100"
                      },
                      {
                        "resaltada": false,
                        "valor": "0.0476"
                      }
                    ]
                  ],
                  "nombre": "la división en tres filas"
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
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": ", arriba, cambia en cada fila: 200, 300, 600…"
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
                        "value": "SUM(tSales[amount])"
                      },
                      {
                        "type": "text",
                        "value": ", abajo, es 2100 en todas."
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
                "value": "El pedido 103 pesa el triple que el 101, porque su importe es el triple. Sin redondear, los ocho valores suman 1."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra la ventana de Power Pivot y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Qué parte del total es cada pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres vecinos reparten la factura del agua, que es de 80, según lo que gastó cada uno. Tienen esta tabla en un modelo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pisos con sus litros. A, 30. B, 50. C, 120.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "piso",
                  "resaltada": false
                },
                {
                  "nombre": "litros",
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
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C"
                  },
                  {
                    "resaltada": false,
                    "valor": "120"
                  }
                ]
              ],
              "nombre": "tAgua"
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
                    "value": "Escribe la fórmula de una columna con la parte del gasto de cada piso."
                  }
                ],
                "tipo": "texto"
              }
            ],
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
                    "value": "Escribe otra columna con lo que paga cada uno. ¿Cuánto es?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Por qué esta medida no sirve?"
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
          "code": "Pago := 80 * tAgua[litros]",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "ensena": "contexto-de-fila",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir una medida con el nombre de una columna y ninguna función:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Importe := tSales[amount]",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La medida queda en error. El aviso dice que no se puede saber qué valor de amount usar. Es lógico: una medida no tiene delante una fila de tSales, sino un grupo, y la columna tiene ocho valores. Dile cómo juntarlos en uno, por ejemplo con SUM:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Importe := SUM(tSales[amount])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/contexto-de-fila",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El contexto de fila es la fila que DAX tiene delante en cada momento de la cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la caja del supermercado, los productos pasan de uno en uno. Cuando se oye «precio», es el del producto que está pasando, no el de toda la compra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres productos. El pan, a 2, ya pasó. La leche, a 3, pasa ahora y está resaltada. El jabón, a 5, espera.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "momento",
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
                  },
                  {
                    "resaltada": false,
                    "valor": "ya pasó"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "leche"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "pasa ahora"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jabón"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "espera"
                  }
                ]
              ],
              "nombre": "la caja"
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
            "value": "A saber qué valor toma una columna dentro de una fórmula de DAX y por qué la misma fórmula puede fallar en una medida."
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
            "value": "En la ficha anterior multiplicaste la cantidad de unidades por el precio. Cada una de esas columnas tiene ocho números, y la fórmula no decía cuál usar. Aun así, cada fila salió bien."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si no sabes cómo elige, no entenderás por qué otras veces falla."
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
            "value": "Antes de escribir una columna en una fórmula, pregúntate si quieres el dato de una línea o el resumen de todas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/contexto-de-las-f%C3%B3rmulas-dax-2728fae0-8309-45b6-9d32-1d600440a7ad",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/columnas-calculadas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera da 17, la suma de todas las unidades, en esa fila y en todas las demás. La segunda da 0.2353: las 4 unidades del pedido 106 entre 17."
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
                    "value": "=tAgua[litros] / SUM(tAgua[litros])"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La suma es 200. A, 0.15: 30 entre 200. B, 0.25: 50 entre 200. C, 0.6: 120 entre 200."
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
                    "value": "=80 * tAgua[litros] / SUM(tAgua[litros])"
                  },
                  {
                    "type": "text",
                    "value": ". A paga 12; B, 20; C, 48. Juntos son 80."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Porque en una medida no hay contexto de fila. Hay tres valores de litros y la fórmula no dice cuál usar."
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
      "contexto de fila",
      "contextos de fila"
    ],
    "titulo": "Contexto de fila"
  },
  "analisis-de-datos/excel/dax-en-excel/countrows": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que en Filas cambias channel por status (estado). ¿Qué da Pedidos en cada estado y en el total?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El estado de los ocho pedidos. 101, completed. 102, completed. 103, cancelled. 104, completed. 105, completed. 106, completed. 107, pending. 108, completed.",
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
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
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
                  }
                ]
              ],
              "nombre": "estado de cada pedido"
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
            "children": [
              {
                "type": "text",
                "value": "COUNTROWS"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " da el número de filas de una tabla. Su argumento es la tabla, no una columna:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "COUNTROWS(tabla)",
          "language": "dax",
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
                    "value": "Cuenta solo las filas que deja el contexto de filtro."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Le da igual si hay celdas vacías en esas filas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si no queda ninguna fila, no da 0: la celda del resumen se queda vacía."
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
            "value": "En tSales hay una fila por pedido. Por eso contar filas es contar pedidos."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:"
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
              "code": "Pedidos := COUNTROWS(tSales)",
              "language": "dax",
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel deja marcadas channel (canal), Importe total y Pedidos:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel, Importe total y Pedidos. Importe calculado no está marcada. Abajo, Filas tiene channel y Valores, Importe total y Pedidos.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ channel",
                    "☑ fx Importe total",
                    "☐ fx Importe calculado",
                    "☑ fx Pedidos"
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
                  "valor": "channel"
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
                  "valor": [
                    "Importe total",
                    "Pedidos"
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
                "value": "La figura muestra solo una parte de tSales."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/countrows/1",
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
              "descripcion": "La hoja Canales. Online, 1400 y 5 pedidos. Store, 700 y 3. Total general, 2100 y 8.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Importe total"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Pedidos"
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
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "5"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "5"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "Online recibe más pedidos, 5 contra 3. También son algo más grandes: 1400 entre 5 son 280 por pedido, y 700 entre 3 son 233.33."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cuentan todos los pedidos, con cualquier estado: completados, cancelados y pendientes."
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
        "titulo": "Contar los pedidos de cada canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un hotel tiene en su modelo la tabla tReservas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco reservas. La 1, planta baja, con desayuno. La 2, planta alta, sin dato de desayuno. La 3, alta, sin desayuno. La 4, baja, con desayuno. La 5, alta, con desayuno.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "reserva",
                  "resaltada": false
                },
                {
                  "nombre": "planta",
                  "resaltada": false
                },
                {
                  "nombre": "desayuno",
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
                    "valor": "baja"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "alta"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "alta"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "baja"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "alta"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "tReservas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "La medida se llama Reservas y da cuántas reservas hay.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Reservas"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuántas reservas hay"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escribe la medida."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Pones planta en Filas. ¿Qué sale en cada una y en el total?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "A la reserva 2 le falta un dato. ¿Cuenta?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El hotel abre una planta más, la media, y todavía no tiene reservas. ¿Sale en el resumen?"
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
    "ensena": "countrows",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Contar las filas de una tabla a la que el filtro no llega. Quieres los clientes de cada canal y escribes:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Número de clientes := COUNTROWS(tCustomers)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "La medida da 5 en Online, 5 en Store y 5 en el total. La columna está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "canal",
                  "resaltada": false
                },
                {
                  "nombre": "Número de clientes",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "por canal"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sale 5 en todas las filas. El canal está en tSales, el lado «varios». Los filtros van del lado «uno» al lado «varios», no al revés, así que ninguno llega a tCustomers y cuenta siempre a los cinco clientes. Lo que quieres contar está en tSales; la ficha siguiente te enseña cómo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/countrows",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "COUNTROWS cuenta filas, sin mirar lo que hay escrito en ellas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber cuánta gente hay en una cola, cuentas cabezas. No necesitas los nombres."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una cola con cuatro puestos. Rosa, alguien sin nombre, Iván y otra persona sin nombre. Son 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "quién",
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
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "?"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "?"
                  }
                ]
              ],
              "nombre": "la cola"
            },
            {
              "columnas": [
                {
                  "nombre": "respuesta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "¿cuántos son?"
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
            "value": "A contar cuántas filas de una tabla corresponden a cada grupo del resumen."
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
            "value": "Online vende el doble que la tienda. ¿Porque recibe más pedidos o porque son más grandes? Te falta saber cuántos pedidos tiene cada canal. Más adelante querrás usar ese número en otras cuentas, así que lo necesitas como medida."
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
            "value": "Pregúntate qué es una fila de esa tabla. Eso es lo que vas a contar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/countrows-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "cancelled, 1. completed, 6. pending, 1. El total sigue siendo 8: son las mismas filas, repartidas de otra manera."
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
                    "value": "Reservas := COUNTROWS(tReservas)"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "alta, 3. baja, 2. Total, 5."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sí. COUNTROWS cuenta la fila aunque tenga celdas vacías."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No. Ninguna reserva de tReservas nombra la planta media, así que no hay fila para ella. Tampoco verás un 0."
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
      "COUNTROWS"
    ],
    "titulo": "COUNTROWS"
  },
  "analisis-de-datos/excel/dax-en-excel/dateadd": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar el libro, que escribes esta medida. Al restar, una celda vacía cuenta como 0:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Cambio := [Ventas] - [Ventas mes anterior]",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué da en los meses 1, 2 y 3? ¿Cuál de los tres números es una comparación de verdad?"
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
                "value": "DATEADD"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " da las fechas de la celda, movidas hacia atrás o hacia delante. Se usa como filtro de CALCULATE, y lleva tres argumentos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "DATEADD(calendario[fecha], cuántos, unidad)",
          "language": "dax",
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
                    "value": "La columna de fechas de una tabla de calendario marcada como tabla de fechas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cuántos pasos se mueve. Un número negativo va hacia atrás."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La unidad en que se cuentan los pasos. Va sin comillas:"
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
          "descripcion": "DAY se mueve por días, MONTH por meses, QUARTER por trimestres y YEAR por años.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "se mueve por",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "DAY"
                  },
                  {
                    "resaltada": false,
                    "valor": "días"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "MONTH"
                  },
                  {
                    "resaltada": false,
                    "valor": "meses"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "QUARTER"
                  },
                  {
                    "resaltada": false,
                    "valor": "trimestres"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "YEAR"
                  },
                  {
                    "resaltada": false,
                    "valor": "años"
                  }
                ]
              ],
              "nombre": "unidades"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo da fechas que estén en el calendario. Si el mes anterior no está, el resultado queda vacío."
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
                "value": "Necesitas la hoja Meses y tCalendar marcada como tabla de fechas, de la ficha «Inteligencia de tiempo»."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:"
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
              "code": "Ventas mes anterior := CALCULATE([Ventas], DATEADD(tCalendar[date], -1, MONTH))",
              "language": "dax",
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
                        "value": "DATEADD toma los días del mes de la fila y los mueve un mes hacia atrás."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "CALCULATE calcula [Ventas] con esas otras fechas. Como en TOTALYTD, al cambiar las fechas del calendario se quita el filtro del mes."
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
                        "value": "En la hoja Meses, haz clic en la tabla dinámica. En el panel, deja marcadas month (mes), Ventas y Ventas mes anterior. Quita la marca de Ventas YTD:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tCalendar está marcado month. En tSales están marcadas Ventas y Ventas mes anterior; Ventas YTD, no. Abajo, Filas tiene month y Valores, Ventas y Ventas mes anterior.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▾ tCalendar",
                    "☑ month",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ fx Ventas",
                    "☐ fx Ventas YTD",
                    "☑ fx Ventas mes anterior"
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
                  "valor": "month"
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
                  "valor": [
                    "Ventas",
                    "Ventas mes anterior"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/dateadd/1",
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
              "descripcion": "La hoja Meses. Mes 1, 500 y vacío. Mes 2, 700 y 500. Mes 3, vacío y 700. Total general, 1200 y 1200.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Meses",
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
                        "value": "Ventas"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ventas mes anterior"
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
                        "value": "1"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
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
                        "value": "2"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": true,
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
                        "value": "3"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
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
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "500"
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
                  "activa": "Meses",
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
                    "Meses",
                    "Tickets",
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                        "value": "Mes 2: a la izquierda, los 700 de febrero. A la derecha, los 500 de enero."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Mes 1: vacío. Antes de enero de 2026 el calendario no tiene días."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Mes 3: en marzo todavía no hay pedidos apuntados, pero su mes anterior es febrero, con 700."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Los demás meses no salen, porque las dos medidas están vacías."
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
                "value": "El total mueve el año entero un mes hacia atrás. No compara nada útil, así que no lo leas."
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
        "titulo": "Ventas del mes anterior"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un teatro tiene la medida Entradas y una tabla de calendario con todos los días de 2025 y 2026. Pones el año en Filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En 2025, 1200 entradas. En 2026, 1500. La tabla de calendario se llama tDias y su columna de fechas, fecha. La medida que quieres se llama Año anterior y da las entradas del año anterior.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "año",
                  "resaltada": false
                },
                {
                  "nombre": "Entradas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2025"
                  },
                  {
                    "resaltada": false,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "1500"
                  }
                ]
              ],
              "nombre": "por año"
            },
            {
              "columnas": [
                {
                  "nombre": "tabla",
                  "resaltada": false
                },
                {
                  "nombre": "columna de fechas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "tDias"
                  },
                  {
                    "resaltada": false,
                    "valor": "fecha"
                  }
                ]
              ],
              "nombre": "el calendario"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Año anterior"
                  },
                  {
                    "resaltada": false,
                    "valor": "las del año anterior"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escribe la medida."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da en 2025 y en 2026?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cuánto creció 2026, en entradas?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien borra 2025 del calendario. ¿Qué da la medida Año anterior en 2026?"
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
    "ensena": "dateadd",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar el signo menos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Ventas mes anterior := CALCULATE([Ventas], DATEADD(tCalendar[date], 1, MONTH))",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Con 1, el mes 1 da 700 y el mes 2 queda vacío. Con -1, el mes 1 queda vacío y el mes 2 da 500. Las ventas son 500 y 700. La columna con 1 está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "Ventas",
                  "resaltada": false
                },
                {
                  "nombre": "con 1",
                  "resaltada": true
                },
                {
                  "nombre": "con -1",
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
                    "valor": "500"
                  },
                  {
                    "resaltada": true,
                    "valor": "700"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "700"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ]
              ],
              "nombre": "con 1 y con -1"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No sale ningún aviso, pero enero muestra las ventas de febrero. Comprueba siempre una fila: al lado de febrero tiene que estar el número de enero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/dateadd",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "DATEADD toma las fechas de una celda y las mueve en el calendario."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En un calendario de pared, estás en la hoja de febrero. Pasas una hoja hacia atrás y lees lo que apuntaste en enero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Estás en febrero y lees enero. Estás en marzo y lees febrero. Estás en abril y lees marzo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "estás en",
                  "resaltada": false
                },
                {
                  "nombre": "lees",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "enero"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "febrero"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "abril"
                  },
                  {
                    "resaltada": false,
                    "valor": "marzo"
                  }
                ]
              ],
              "nombre": "una hoja hacia atrás"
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
            "value": "A poner al lado de cada mes lo que se vendió el mes anterior."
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
            "value": "En febrero se vendieron 700. ¿Es mucho o poco? Depende de enero. En una hoja mirarías la celda de encima, pero una medida no sabe qué celda tiene encima. Solo conoce las fechas de la suya."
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
            "value": "Antes de creer una comparación, mira si el periodo anterior está completo y si el actual ya ha terminado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/dateadd-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/inteligencia-de-tiempo"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mes 1, 500. Mes 2, 200. Mes 3, -700."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo la del mes 2: febrero vendió 200 más que enero. En el mes 1 no hay un mes anterior con el que comparar. En el 3 no hay ventas apuntadas todavía, y -700 parecería una caída."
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
                    "value": "La medida:"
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
          "code": "Año anterior := CALCULATE([Entradas], DATEADD(tDias[fecha], -1, YEAR))",
          "language": "dax",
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
                    "value": "2025 queda vacío, porque 2024 no está en el calendario. En 2026 da 1200."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "300: 1500 menos 1200."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Queda vacío. DATEADD solo da fechas que estén en el calendario, y ya no están las de 2025."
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
    "terminos": [
      "DATEADD"
    ],
    "titulo": "DATEADD"
  },
  "analisis-de-datos/excel/dax-en-excel/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que escribes estas dos fórmulas en el área de cálculo de tProducts, la tabla de productos. ¿Qué sale en cada una?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Catálogo := SUM(tProducts[price])\nPrueba := SUM(C2:C4)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Tres productos con su precio. Mouse, 100. Monitor, 300. Cable, 50.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "product_name",
                  "resaltada": false
                },
                {
                  "nombre": "price",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mouse"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Monitor"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cable"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "tProducts"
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
            "children": [
              {
                "type": "text",
                "value": "DAX"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Data Analysis Expressions, expresiones de análisis de datos) es el lenguaje de las fórmulas del modelo de datos. Un lenguaje es aquí un grupo de palabras y de reglas para escribir fórmulas."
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
                    "value": "Se parece a lo que ya escribes en una hoja: una función, paréntesis y argumentos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Nombra columnas y tablas, no celdas sueltas. No entiende direcciones como I2."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una columna se escribe con el nombre de su tabla delante: tSales[amount]."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las funciones se llaman siempre en inglés, aunque tu Excel esté en español. Muchas ya las conoces, como SUM."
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
                "value": "Una fórmula con nombre, guardada en el modelo, se llama medida. La primera que vas a escribir suma los importes de todos los pedidos."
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
                        "value": "Abre modelo.xlsx. En la pestaña Power Pivot de la cinta, pulsa Administrar (Manage). En la ventana que se abre, haz clic abajo en la pestaña tSales, la tabla de ventas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Debajo de los datos hay unas filas vacías. Es el Área de cálculo (Calculation Area). Si no la ves, pulsa Área de cálculo en la pestaña Inicio (Home) de esa ventana."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en una casilla vacía de esa área, da igual cuál, y escribe esta fórmula. Lo que escribes sale arriba, en la barra de fórmulas:"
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
              "code": "Importe total := SUM(tSales[amount])",
              "language": "dax",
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
                        "type": "inlineCode",
                        "value": "Importe total"
                      },
                      {
                        "type": "text",
                        "value": " es el nombre que le pones a la cuenta. Puede tener espacios."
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
                        "value": ":="
                      },
                      {
                        "type": "text",
                        "value": ", dos puntos y un igual, separa el nombre de la fórmula."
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
                        "value": "SUM"
                      },
                      {
                        "type": "text",
                        "value": " suma una columna. En una hoja en español la llamas SUMA; aquí, no."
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
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " es la columna amount (importe) de la tabla tSales."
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
                        "value": "Pulsa Entrar."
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
        "id": "analisis-de-datos/excel/dax-en-excel/definicion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con los ocho pedidos de tSales. Resaltadas, la barra de fórmulas, con Importe total := SUM(tSales[amount]), y el área de cálculo, debajo de los datos, con Importe total: 2100. Abajo, la pestaña tSales está elegida entre las cuatro tablas.",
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
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "C2"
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
                      "valor": "C1"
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
                      "valor": "C4"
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
                      "valor": "C3"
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
                  "valor": "Power Pivot para Excel"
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
                    "Diseñar",
                    "Avanzadas"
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
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Importe total := SUM(tSales[amount])"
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
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "Importe total: 2100",
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Importe total: 2100"
                  ]
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tSales",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers",
                    "tProducts",
                    "tCalendar"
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
                "value": "La figura muestra 3 de las 9 columnas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "2100 es la suma de los ocho importes: 200 + 300 + 600 + 300 + 100 + 200 + 300 + 100. Junto al número, Power Pivot escribe el nombre de la cuenta."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La fórmula no está en ninguna hoja. Está en el modelo, y por eso podrá usarla cualquier tabla dinámica del modelo. Lo harás en la ficha siguiente."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra la ventana de Power Pivot y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear medida"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca tiene en su modelo la tabla tPrestamos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro préstamos con sus días. El faro, 12. Mapas, 14. Mapas, 8. Cuentos, 5. La fórmula que quieres se llama Días totales y suma la columna dias.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "libro",
                  "resaltada": false
                },
                {
                  "nombre": "dias",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "El faro"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Mapas"
                  },
                  {
                    "resaltada": false,
                    "valor": "14"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Mapas"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cuentos"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "tPrestamos"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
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
                    "valor": "Días totales"
                  },
                  {
                    "resaltada": false,
                    "valor": "suma la columna dias"
                  }
                ]
              ],
              "nombre": "la fórmula que quieres"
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
                    "value": "Escribe esa fórmula."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué número muestra el área de cálculo?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un compañero ha escrito "
                  },
                  {
                    "type": "inlineCode",
                    "value": "Días totales := SUMA(B2:B5)"
                  },
                  {
                    "type": "text",
                    "value": ". ¿Qué dos cosas tiene que cambiar?"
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
    "ensena": "dax",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la función en español:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Importe total := SUMA(tSales[amount])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una hoja en español, la función SUMA existe. DAX no tiene ninguna con ese nombre. Power Pivot avisa de que no la reconoce y la medida queda en error. Haz clic en ella, cambia SUMA por SUM en la barra de fórmulas y pulsa Entrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "DAX es la manera de escribir cuentas dentro del modelo. No señala celdas: llama a las tablas y a las columnas por su nombre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Es como pedir algo en una cocina ajena. «Lo de los cajones 1 y 2» se queda corto si mañana hay cubiertos también en el 3. «Los cubiertos» vale siempre. Lo mismo le pasa a I2:I9 cuando llega un pedido nuevo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos maneras de pedir lo mismo. Por el sitio, los cajones 1 y 2 y el rango I2:I9. Por el nombre, los cubiertos y tSales[amount]. La columna por el nombre está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "por el sitio",
                  "resaltada": false
                },
                {
                  "nombre": "por el nombre",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "cajones 1 y 2"
                  },
                  {
                    "resaltada": true,
                    "valor": "los cubiertos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "I2:I9"
                  },
                  {
                    "resaltada": true,
                    "valor": "tSales[amount]"
                  }
                ]
              ],
              "nombre": "pedir lo mismo"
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
            "value": "En algunos países, las fórmulas de Excel separan los argumentos con punto y coma y no con coma. Power Pivot suele pedir el mismo separador que usas en tus hojas. En este curso es la coma."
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
            "value": "A escribir en el modelo de datos una fórmula tuya, con un nombre y sin celdas."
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
            "value": "Tu tabla dinámica del modelo suma los importes de cada país o cuenta sus clientes. Pero quieres saber a cuánto sale cada unidad, y para eso hay que dividir una suma entre otra. El panel Campos de tabla dinámica (PivotTable Fields) no ofrece esa cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hace falta una fórmula. Pero el modelo no tiene celdas: ¿dónde se escribe, y cómo se le dice qué tiene que sumar?"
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
            "value": "Si ves una dirección como B2 en una fórmula de DAX, está mal. Busca el nombre de la columna."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/dax-overview",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo",
      "analisis-de-datos/excel/tablas-de-excel/referencias-estructuradas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Catálogo da 450, que es 100 + 300 + 50. Prueba da un error, porque C2:C4 son celdas de una hoja y DAX solo conoce tablas y columnas."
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
                    "value": "Días totales := SUM(tPrestamos[dias])"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "39, que es 12 + 14 + 8 + 5."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "SUMA por SUM, porque las funciones de DAX van en inglés. Y B2:B5 por tPrestamos[dias], porque DAX no usa celdas."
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
      "DAX"
    ],
    "titulo": "DAX en Excel"
  },
  "analisis-de-datos/excel/dax-en-excel/distinctcount-y-countrows": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres saber cuántos pedidos hace de media cada comprador:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La medida se llama Frecuencia y da los pedidos por comprador.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Frecuencia"
                  },
                  {
                    "resaltada": false,
                    "valor": "pedidos por comprador"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Con qué fórmula? ¿Qué da en cada canal y en el total?"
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
                "value": "DISTINCTCOUNT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " da el número de valores diferentes de una columna. Su argumento es una columna:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "DISTINCTCOUNT(tabla[columna])",
          "language": "dax",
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
                    "value": "Mira solo las filas que deja el contexto de filtro."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si hay celdas vacías, el vacío cuenta como un valor más."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Hace la misma cuenta que Recuento distinto. La diferencia es que esta la escribes tú, y así puedes usarla con comodidad dentro de otras medidas."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX». customer_id es el código del cliente:"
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
              "code": "Compradores := DISTINCTCOUNT(tSales[customer_id])",
              "language": "dax",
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel, quita la marca de Importe total y deja marcadas channel (canal), Pedidos y Compradores:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel, Pedidos y Compradores. Importe total no está marcada. Abajo, Filas tiene channel y Valores, Pedidos y Compradores.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ channel",
                    "☐ fx Importe total",
                    "☑ fx Pedidos",
                    "☑ fx Compradores"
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
                  "valor": "channel"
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
                  "valor": [
                    "Pedidos",
                    "Compradores"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/distinctcount-y-countrows/1",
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
              "descripcion": "La hoja Canales. Online, 5 pedidos y 2 compradores. Store, 3 y 2. Total general, 8 y 4.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Pedidos"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Compradores"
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
                        "selected": false,
                        "tabla": null,
                        "value": "5"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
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
                        "value": "3"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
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
                        "value": "8"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "2"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
              "descripcion": "Pedidos de Online. 101 de C1, 103 de C1, 104 de C3, 106 de C1 y 108 de C3. Pedidos de Store. 102 de C2, 105 de C2 y 107 de C4.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "order_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "customer_id",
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
                        "valor": "108"
                      },
                      {
                        "resaltada": false,
                        "valor": "C3"
                      }
                    ]
                  ],
                  "nombre": "pedidos de Online"
                },
                {
                  "columnas": [
                    {
                      "nombre": "order_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "customer_id",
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
                        "valor": "C2"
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
                        "valor": "107"
                      },
                      {
                        "resaltada": false,
                        "valor": "C4"
                      }
                    ]
                  ],
                  "nombre": "pedidos de Store"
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
                        "value": "Los cinco pedidos de Online son de dos personas, C1 y C3."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Los tres de Store son de otras dos, C2 y C4."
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
                "value": "Aquí 2 y 2 suman 4 porque nadie compró en los dos canales. No siempre pasa. Con month (mes), de tCalendar, en Filas, el resumen sería este:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "En enero, 3 pedidos y 2 compradores. En febrero, 5 y 4. En el total, 8 pedidos y 4 compradores. La fila del total está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "mes",
                      "resaltada": false
                    },
                    {
                      "nombre": "Pedidos",
                      "resaltada": false
                    },
                    {
                      "nombre": "Compradores",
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
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "4"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "total"
                      },
                      {
                        "resaltada": true,
                        "valor": "8"
                      },
                      {
                        "resaltada": true,
                        "valor": "4"
                      }
                    ]
                  ],
                  "nombre": "por mes"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "2 y 4 no suman 4. Los dos compradores de enero volvieron en febrero, y en el total cada uno cuenta una vez."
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
        "titulo": "Contar pedidos y clientes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un museo apunta cada visita en la tabla tVisitas de su modelo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco visitas. En mayo, los pases A1, B2 y A1. En junio, A1 y C3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "pase",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "mayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "A1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "mayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "B2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "mayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "A1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "A1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  }
                ]
              ],
              "nombre": "tVisitas"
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
                    "value": "Escribe dos medidas: una cuenta las visitas y la otra, los pases diferentes."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da cada una en mayo, en junio y en el total?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Por qué los pases de mayo y junio no suman el total?"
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
    "ensena": "distinctcount",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar COUNT. En la hoja, esa función solo cuenta números. En DAX cuenta también los textos, y no quita los repetidos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Compradores := COUNT(tSales[customer_id])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "COUNT da 5 en Online, 3 en Store y 8 en el total. DISTINCTCOUNT da 2, 2 y 4. La columna COUNT está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "canal",
                  "resaltada": false
                },
                {
                  "nombre": "COUNT",
                  "resaltada": true
                },
                {
                  "nombre": "DISTINCTCOUNT",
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
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "COUNT no quita repetidos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los números de COUNT son los de los pedidos. Si tu cuenta de clientes sale igual que la de pedidos, desconfía."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/distinctcount-y-countrows",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "DISTINCTCOUNT recorre una columna y cuenta cada valor una sola vez, por mucho que se repita."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una cafetería apunta la tarjeta de cliente en cada café. Hay cinco cafés, pero solo tres tarjetas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco cafés con las tarjetas T7, T3, T7, T9 y T7. Son 5 cafés y 3 tarjetas distintas. La segunda respuesta está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "café",
                  "resaltada": false
                },
                {
                  "nombre": "tarjeta",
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
                    "valor": "T7"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "T3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "T7"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "T9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "T7"
                  }
                ]
              ],
              "nombre": "cafés de hoy"
            },
            {
              "columnas": [
                {
                  "nombre": "pregunta",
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
                    "valor": "¿cuántos cafés?"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "¿cuántas tarjetas?"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "dos preguntas"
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
            "value": "A escribir una medida que cuenta cuántos valores diferentes hay en una columna."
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
            "value": "En la tienda (Store) se hicieron tres pedidos. ¿De cuántas personas son? Recuento distinto lo cuenta en el resumen, pero solo sirve para verlo. Si quieres dividir los pedidos entre los compradores, necesitas ese número dentro de una fórmula."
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
            "value": "«¿Cuántas veces pasó?» se contesta contando filas. «¿A cuántas personas les pasó?», contando valores distintos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/distinctcount-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/countrows",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto"
    ],
    "respuesta": [
      {
        "datos": {
          "code": "Frecuencia := [Pedidos] / [Compradores]",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Online, 2.5: 5 entre 2. Store, 1.5: 3 entre 2. Total, 2: 8 entre 4."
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
                    "value": "Las dos medidas:"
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
          "code": "Visitas := COUNTROWS(tVisitas)\nPases := DISTINCTCOUNT(tVisitas[pase])",
          "language": "dax",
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
                    "value": "Visitas: mayo 3, junio 2, total 5. Pases: mayo 2, junio 2, total 3."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Porque el pase A1 se usó los dos meses. En el total cuenta una sola vez: A1, B2 y C3."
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
    "terminos": [
      "DISTINCTCOUNT"
    ],
    "titulo": "DISTINCTCOUNT"
  },
  "analisis-de-datos/excel/dax-en-excel/divide": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuántos pedidos hacen falta para completar uno? Es [Pedidos] entre [Pedidos completos]. Escríbelo con DIVIDE y di qué da en cada país:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Mexico, 5 pedidos y 4 completados. Spain, 2 y 2. En blanco, 1 pedido y ninguno completado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "país",
                  "resaltada": false
                },
                {
                  "nombre": "Pedidos",
                  "resaltada": false
                },
                {
                  "nombre": "completos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(en blanco)"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "por país"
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
            "children": [
              {
                "type": "text",
                "value": "DIVIDE"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " divide el primer argumento entre el segundo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "DIVIDE(arriba, abajo)\nDIVIDE(arriba, abajo, otro valor)",
          "language": "dax",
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
                    "value": "Si lo de abajo es 0 o está vacío, el resultado queda vacío."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El tercer argumento es opcional. Es el número que quieres ver en ese caso, en lugar del vacío."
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
            "value": "Con la barra "
          },
          {
            "type": "inlineCode",
            "value": "/"
          },
          {
            "type": "text",
            "value": ", dividir un número entre cero o entre un vacío da un error en la tabla dinámica."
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
                        "value": "En modelo.xlsx, crea estas dos medidas en la tabla tSales (ventas), como en la ficha «Medida de DAX». En la segunda, elige la categoría Número con 2 decimales:"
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
              "code": "Pedidos completos := CALCULATE([Pedidos], tSales[status] = \"completed\")\nTicket := DIVIDE([Ventas], [Pedidos completos])",
              "language": "dax",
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
                        "value": "La primera medida cuenta los pedidos cuyo estado (status) es completado (completed)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La segunda, Ticket, divide lo vendido entre esos pedidos. Las dos partes cuentan los mismos pedidos: por eso no vale dividir entre la medida Pedidos, que incluye también los cancelados y los pendientes."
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
                        "value": "Crea otra tabla dinámica del modelo en una hoja nueva, como en la ficha «Contexto de filtro», y llama Tickets a la hoja."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el panel, marca product_name (nombre del producto), de tProducts. En tSales, marca las medidas Ventas, Pedidos completos y Ticket."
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
        "id": "analisis-de-datos/excel/dax-en-excel/divide/1",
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
              "descripcion": "La hoja Tickets. Cable, 400, 3 pedidos completados y ticket 133.33. Monitor, 300, 1 y 300.00. Mouse, 500, 2 y 250.00. Total general, 1200, 6 y 200.00.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "dinamica": "A3:D7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Tickets",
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
                        "value": "Ventas"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Pedidos completos"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ticket"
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
                        "value": "Cable"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": true,
                        "tabla": null,
                        "value": "133.33"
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
                        "value": "Monitor"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "300.00"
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
                        "value": "Mouse"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "250.00"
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
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "200.00"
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
                  "valor": "modelo.xlsx - Excel"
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "133.333333333333"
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
                  "activa": "Tickets",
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
                    "Tickets",
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                        "value": "Cable vende 400 en 3 pedidos: 133.33 por pedido."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Monitor solo tiene un pedido completado, de 300. Ese es su ticket."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El total divide 1200 entre 6. No es el promedio de los tres tickets de encima."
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
                "value": "Aquí la barra "
              },
              {
                "type": "inlineCode",
                "value": "/"
              },
              {
                "type": "text",
                "value": " habría dado lo mismo, porque los tres productos tienen pedidos completados. La diferencia se ve cuando un grupo no tiene ninguno."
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
        "titulo": "Ticket completado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un servicio de reparto tiene estas dos medidas por ciudad:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Lima, 90 kilos y 6 viajes. Quito, 40 kilos y 5 viajes. Bogotá, 12 kilos y ningún viaje todavía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "ciudad",
                  "resaltada": false
                },
                {
                  "nombre": "Kilos",
                  "resaltada": false
                },
                {
                  "nombre": "Viajes",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Lima"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Quito"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Bogotá"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "por ciudad"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "La medida se llama Kilos por viaje y da la carga media.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Kilos por viaje"
                  },
                  {
                    "resaltada": false,
                    "valor": "la carga media"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escribe la medida de manera que nunca dé un error."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da en cada ciudad?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da en el total? Los kilos de Bogotá también cuentan."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué cambia si añades 0 como tercer argumento?"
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
    "ensena": "divide",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir esa cuenta con la barra. Así sale con el nombre de los clientes (name, de tCustomers) en Filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Pedidos por completado := [Pedidos] / [Pedidos completos]",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Con la barra, Ana da 1.50, Leo el error #NUM!, Luis 1.00 y Marta 1.00. Con DIVIDE, los mismos números y, en Leo, una celda vacía. La columna con barra está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cliente",
                  "resaltada": false
                },
                {
                  "nombre": "con /",
                  "resaltada": true
                },
                {
                  "nombre": "con DIVIDE",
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
                    "valor": "1.50"
                  },
                  {
                    "resaltada": false,
                    "valor": "1.50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": true,
                    "valor": "#NUM!"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "1.00"
                  },
                  {
                    "resaltada": false,
                    "valor": "1.00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": true,
                    "valor": "1.00"
                  },
                  {
                    "resaltada": false,
                    "valor": "1.00"
                  }
                ]
              ],
              "nombre": "la misma cuenta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "#NUM!"
          },
          {
            "type": "text",
            "value": " ("
          },
          {
            "type": "inlineCode",
            "value": "#¡NUM!"
          },
          {
            "type": "text",
            "value": " en español) es el aviso de un número que no se puede calcular. Leo tiene un pedido y ninguno completado. El error aparece solo en grupos así, y puedes entregar el resumen sin haberlo visto. Cambia la barra por DIVIDE."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/divide",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "DIVIDE divide, y si no se puede, deja la casilla vacía."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Repartes galletas entre niños. Si no hay ningún niño, «¿cuántas tocan a cada uno?» no tiene respuesta. Lo razonable es no escribir nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "12 galletas entre 4 niños, 3. Entre 6, 2. Entre 0, la casilla queda vacía. La última fila está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "galletas",
                  "resaltada": false
                },
                {
                  "nombre": "niños",
                  "resaltada": false
                },
                {
                  "nombre": "cada uno",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "12"
                  },
                  {
                    "resaltada": true,
                    "valor": "0"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "reparto"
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
            "value": "El tercer argumento tienta a escribir 0. Piénsalo antes: un ticket de 0 dice que se vendió gratis, y una celda vacía dice que no se vendió."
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
            "value": "A dividir dos medidas sin que aparezca un error cuando no hay entre qué dividir."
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
            "value": "Quieres el ticket promedio de los pedidos completados, y también cuántos pedidos recibes por cada uno que se completa. Son dos divisiones entre los pedidos completados. Con la barra "
          },
          {
            "type": "inlineCode",
            "value": "/"
          },
          {
            "type": "text",
            "value": " van bien mientras todos los grupos tengan alguno. El día que un grupo tenga pedidos y ninguno completado, habrá que dividir un número entre nada, y el resumen mostrará un error."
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
            "value": "Antes de dividir dos medidas, imagina un grupo que tenga lo de arriba y nada abajo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/divide-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/calculate",
      "analisis-de-datos/excel/dax-en-excel/countrows",
      "analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio"
    ],
    "respuesta": [
      {
        "datos": {
          "code": "Pedidos por completado := DIVIDE([Pedidos], [Pedidos completos])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mexico, 1.25: 5 entre 4. Spain, 1. En (en blanco) la celda queda vacía, porque no hay ningún pedido completado entre el que dividir."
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
                    "value": "Kilos por viaje := DIVIDE([Kilos], [Viajes])"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Lima, 15. Quito, 8. Bogotá queda vacía."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "12.91: 142 kilos entre 11 viajes."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Solo cambia Bogotá, que pasa a mostrar 0. Parecería que sus viajes van sin carga, y lo que pasa es que aún no hay viajes."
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
      "DIVIDE"
    ],
    "titulo": "DIVIDE"
  },
  "analisis-de-datos/excel/dax-en-excel/filter": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la medida, que cambias 300 por 200 en la fórmula. ¿Qué pedidos pasan? ¿Cuánto dan Online, Store y el total?"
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
                "value": "FILTER en DAX"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " recorre una tabla fila por fila y devuelve otra tabla, solo con las filas que cumplen una condición:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "FILTER(tabla, condición)",
          "language": "dax",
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
                    "value": "Es un iterador, como SUMX. Recorre las filas que deja el contexto de filtro, y dentro de la condición el nombre de una columna da el valor de esa fila."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La condición puede usar varias columnas de la fila, y también una cuenta con ellas."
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
                    "value": "&&"
                  },
                  {
                    "type": "text",
                    "value": " une dos condiciones y significa «y»: se tienen que cumplir las dos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El resultado es una tabla, no un número. Se pone dentro de una función que la use, como SUMX para sumar o COUNTROWS para contar."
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
            "value": "Se llama igual que la función FILTER de la hoja, pero aquella escribe las filas en las celdas. Esta no enseña nada: las pasa a la función que la rodea."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:"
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
              "code": "Ventas grandes := SUMX(FILTER(tSales, tSales[status] = \"completed\" && tSales[amount] >= 300), tSales[amount])",
              "language": "dax",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Léela de dentro afuera:"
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
                        "value": "FILTER deja los pedidos con status (estado) igual a completed (completado) y con amount (importe) de 300 o más. "
                      },
                      {
                        "type": "inlineCode",
                        "value": ">="
                      },
                      {
                        "type": "text",
                        "value": " es «mayor o igual»."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "SUMX recorre esos pedidos y suma su importe."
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcada channel (canal) y quita la marca de todas las medidas. Después marca Ventas y Ventas grandes, en ese orden:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel, Ventas y Ventas grandes. Importe total no está marcada. Abajo, Filas tiene channel y Valores, Ventas y Ventas grandes.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ channel",
                    "☐ fx Importe total",
                    "☑ fx Ventas",
                    "☑ fx Ventas grandes"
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
                  "valor": "channel"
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
                  "valor": [
                    "Ventas",
                    "Ventas grandes"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/filter/1",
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
              "descripcion": "La hoja Canales. Online, 800 en ventas y 300 en ventas grandes. Store, 400 y 300. Total general, 1200 y 600.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Ventas"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ventas grandes"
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
                        "selected": false,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "value": "400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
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
                        "value": "1200"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "300"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "En la celda del total, FILTER mira los ocho pedidos y solo pasan dos:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "101, completado, 200, no. 102, completado, 300, sí. 103, cancelado, 600, no. 104, completado, 300, sí. 105, completado, 100, no. 106, completado, 200, no. 107, pendiente, 300, no. 108, completado, 100, no. Están resaltados el 102 y el 104.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "pedido",
                      "resaltada": false
                    },
                    {
                      "nombre": "status",
                      "resaltada": false
                    },
                    {
                      "nombre": "amount",
                      "resaltada": false
                    },
                    {
                      "nombre": "pasa",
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
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "200"
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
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
                      },
                      {
                        "resaltada": true,
                        "valor": "sí"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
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
                      },
                      {
                        "resaltada": true,
                        "valor": "sí"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
                      }
                    ]
                  ],
                  "nombre": "los ocho pedidos"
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
                        "value": "El 103 es el más grande, pero está cancelado. El 107 llega a 300, pero está pendiente."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la celda de Online, FILTER mira solo los cinco pedidos de ese canal, y pasa el 104. En la de Store mira tres, y pasa el 102. Por eso cada canal suma 300."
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
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar completados grandes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una inmobiliaria tiene la tabla tCasas en su modelo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro casas. A, 50 metros y precio 6000. B, 80 y 7200. C, 40 y 3200. D, 100 y 9000.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "casa",
                  "resaltada": false
                },
                {
                  "nombre": "metros",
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
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  },
                  {
                    "resaltada": false,
                    "valor": "6000"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "80"
                  },
                  {
                    "resaltada": false,
                    "valor": "7200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "3200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "9000"
                  }
                ]
              ],
              "nombre": "tCasas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca casas de 50 metros o más que cuesten menos de 100 por metro. Quieres dos medidas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos medidas. Cuántas casas da cuántas cumplen las condiciones. Precio total da la suma de sus precios.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Cuántas casas"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuántas cumplen"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Precio total"
                  },
                  {
                    "resaltada": false,
                    "valor": "la suma de precios"
                  }
                ]
              ],
              "nombre": "las medidas que quieres"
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
                    "value": "Escribe la condición y di qué casas la cumplen."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribe la medida que cuenta esas casas. ¿Cuánto da?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribe la que suma sus precios. ¿Cuánto da?"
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
    "ensena": "filter-en-dax",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir una medida solo con FILTER:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Grandes := FILTER(tSales, tSales[amount] >= 300)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La medida queda en error. Una celda del resumen necesita un número, y FILTER le da una tabla de varias filas y columnas. Di qué quieres hacer con esas filas, por ejemplo contarlas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Grandes := COUNTROWS(FILTER(tSales, tSales[amount] >= 300))",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/filter",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "FILTER en DAX es un colador: entra una tabla y sale otra con menos filas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una frutería apartan las manzanas para la vitrina: tienen que ser rojas y pesar 150 gramos o más. Miran una por una. Las que cumplen las dos cosas van a la vitrina, y las otras, no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una manzana roja de 180 gramos pasa. Una verde de 200, no. Una roja de 120, no. Una roja de 150, sí. Las dos que pasan están resaltadas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "color",
                  "resaltada": false
                },
                {
                  "nombre": "gramos",
                  "resaltada": false
                },
                {
                  "nombre": "pasa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "roja"
                  },
                  {
                    "resaltada": true,
                    "valor": "180"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "verde"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "roja"
                  },
                  {
                    "resaltada": false,
                    "valor": "120"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "roja"
                  },
                  {
                    "resaltada": true,
                    "valor": "150"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "manzanas"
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
            "value": "Las dos condiciones de Ventas grandes miran una columna cada una, así que también vale CALCULATE con dos filtros:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Ventas grandes := CALCULATE([Importe total], tSales[status] = \"completed\", tSales[amount] >= 300)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Da los mismos números, es más corto y suele ser más rápido cuando hay muchas filas. Deja FILTER para las condiciones que mezclan columnas, como la del ejercicio."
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
            "value": "A quedarte, dentro de una medida, solo con las filas que cumplen las condiciones que tú escribas."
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
            "value": "Quieres saber cuánto suman los pedidos completados que son grandes, de 300 o más. Hay que mirar cada pedido, ver si cumple las dos cosas y sumar solo los que pasan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con CALCULATE escribes condiciones sencillas, cada una sobre una columna. Pero hay condiciones que juntan dos columnas de la misma fila, como el precio entre los metros de una casa. Para esas hay que mirar las filas una a una, y eso lo hace FILTER en DAX. Empezarás por los pedidos, que puedes comprobar a mano."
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
            "value": "FILTER elige. Otra función tiene que contar, sumar o promediar lo elegido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/filter-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/sumx",
      "analisis-de-datos/excel/dax-en-excel/calculate",
      "analisis-de-datos/excel/dax-en-excel/countrows"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pasan cuatro: 101, 102, 104 y 106. Online da 700, que es 200 + 300 + 200. Store da 300. El total es 1000."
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
                    "value": "La condición es "
                  },
                  {
                    "type": "inlineCode",
                    "value": "tCasas[metros] >= 50 && tCasas[precio] / tCasas[metros] < 100"
                  },
                  {
                    "type": "text",
                    "value": ". La cumplen B y D, que salen a 90 por metro. A sale a 120, y C solo tiene 40 metros."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Da 2:"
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
          "code": "Cuántas casas := COUNTROWS(FILTER(tCasas, tCasas[metros] >= 50 && tCasas[precio] / tCasas[metros] < 100))",
          "language": "dax",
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
                    "value": "Da 16200, que es 7200 + 9000:"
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
          "code": "Precio total := SUMX(FILTER(tCasas, tCasas[metros] >= 50 && tCasas[precio] / tCasas[metros] < 100), tCasas[precio])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "FILTER en DAX",
      "FILTER de DAX"
    ],
    "titulo": "FILTER en DAX"
  },
  "analisis-de-datos/excel/dax-en-excel/inteligencia-de-tiempo": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que filtras el resumen para ver solo Online. ¿Qué da Ventas YTD en febrero?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Online, las ventas son 200 en el mes 1 y 600 en el mes 2.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "Ventas",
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
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "Ventas de Online"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "inteligencia de tiempo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (time intelligence) es un grupo de funciones de DAX que cambian el filtro de fechas de una medida para calcular o comparar periodos. Al cambiar las fechas del calendario se quitan también los demás filtros de esa tabla, como el del mes. Por eso la celda de febrero puede contar enero."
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
                "value": "TOTALYTD"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una de ellas. Calcula una medida desde el 1 de enero hasta la última fecha de la celda. YTD viene de «year to date», el año hasta la fecha. Cada 1 de enero empieza otra vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "TOTALYTD([medida], calendario[fecha])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Necesitas una tabla de calendario con todos los días de cada año, sin saltos, unida a los hechos por la fecha. Conviene además marcarla como tabla de fechas, para que Power Pivot sepa qué columna es la fecha."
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
                "value": "Los dos primeros pasos preparan el calendario. Solo se hacen una vez en cada libro."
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
                        "value": "En modelo.xlsx, pulsa Power Pivot > Administrar (Manage) y haz clic abajo en la pestaña tCalendar, el calendario."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Diseñar (Design) de esa ventana, pulsa Marcar como tabla de fechas (Mark as Date Table):"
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
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con la pestaña Diseñar elegida y, resaltado, el botón Marcar como tabla de fechas. Debajo se ven los tres primeros días de tCalendar, con date, year y month. Abajo está elegida la pestaña tCalendar.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "date",
                    "tipo": "fecha"
                  },
                  {
                    "elegida": false,
                    "nombre": "year",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "month",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "01/01/2026"
                    },
                    {
                      "valor": "2026"
                    },
                    {
                      "valor": "1"
                    }
                  ],
                  [
                    {
                      "valor": "02/01/2026"
                    },
                    {
                      "valor": "2026"
                    },
                    {
                      "valor": "1"
                    }
                  ],
                  [
                    {
                      "valor": "03/01/2026"
                    },
                    {
                      "valor": "2026"
                    },
                    {
                      "valor": "1"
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
                  "valor": "Power Pivot para Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Diseñar",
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
                    "Diseñar",
                    "Avanzadas"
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
                  "valor": "Marcar como tabla de fechas"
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
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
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
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tCalendar",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers",
                    "tProducts",
                    "tCalendar"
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
                "value": "La figura muestra solo los tres primeros días. Si el botón abre una lista, elige ahí la misma opción. En el cuadro que sale, elige la columna date (fecha) y confirma (Aceptar, OK). Después cierra la ventana de Power Pivot."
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
                        "value": "Crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:"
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
              "code": "Ventas YTD := TOTALYTD([Ventas], tCalendar[date])",
              "language": "dax",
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
                        "value": "[Ventas] es lo que se acumula."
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
                        "value": "tCalendar[date]"
                      },
                      {
                        "type": "text",
                        "value": " es la columna de fechas del calendario, no la de los pedidos."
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
                        "value": "Crea otra tabla dinámica del modelo en una hoja nueva, como en la ficha «Contexto de filtro», y llama Meses a la hoja."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el panel, marca month (mes), de tCalendar. Si aparece en Valores, porque son números, quítale la marca y arrástralo desde la lista de campos hasta Filas (Rows). En tSales, marca Ventas y Ventas YTD."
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
        "id": "analisis-de-datos/excel/dax-en-excel/inteligencia-de-tiempo/1",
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
              "descripcion": "Las primeras filas de la hoja Meses. Mes 1, 500 y 500. Mes 2, 700 y 1200. Mes 3, sin ventas y 1200. Mes 4, sin ventas y 1200.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Meses",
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
                        "value": "Ventas"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ventas YTD"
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
                        "value": "1"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "2"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": true,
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
                        "value": "3"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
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
                        "value": "4"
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
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "1200"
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
                  "activa": "Meses",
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
                    "Meses",
                    "Tickets",
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "La figura llega hasta abril. El resumen sigue hasta el mes 12, y el total general es 1200 en las dos columnas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "En el mes 1, Ventas YTD mira del 1 al 31 de enero y da 500. En el mes 2, del 1 de enero al 28 de febrero y da 1200. La columna desde está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "mes",
                      "resaltada": false
                    },
                    {
                      "nombre": "desde",
                      "resaltada": true
                    },
                    {
                      "nombre": "hasta",
                      "resaltada": false
                    },
                    {
                      "nombre": "Ventas YTD",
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
                        "resaltada": true,
                        "valor": "01/01"
                      },
                      {
                        "resaltada": false,
                        "valor": "31/01"
                      },
                      {
                        "resaltada": false,
                        "valor": "500"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": true,
                        "valor": "01/01"
                      },
                      {
                        "resaltada": false,
                        "valor": "28/02"
                      },
                      {
                        "resaltada": false,
                        "valor": "1200"
                      }
                    ]
                  ],
                  "nombre": "qué fechas mira"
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
                        "value": "En enero las dos columnas coinciden: solo hay un mes."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En febrero, la columna Ventas mira solo ese mes. La columna Ventas YTD mira los dos: 500 + 700."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Desde marzo no hay pedidos, y Ventas queda vacía. Ventas YTD sigue en 1200, porque eso es lo que se lleva vendido."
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
                "value": "Guarda el libro: la ficha siguiente usa la hoja Meses."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ventas acumuladas del año"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca tiene la medida Préstamos y una tabla de calendario con todos los días de 2026 y 2027:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los préstamos de 2026. Enero, 40. Febrero, 25. Marzo, 35. La tabla de calendario se llama tDias y su columna de fechas, fecha. La medida que quieres se llama Préstamos YTD y da los préstamos desde enero.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "Préstamos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "enero"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ]
              ],
              "nombre": "préstamos de 2026"
            },
            {
              "columnas": [
                {
                  "nombre": "tabla",
                  "resaltada": false
                },
                {
                  "nombre": "columna de fechas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "tDias"
                  },
                  {
                    "resaltada": false,
                    "valor": "fecha"
                  }
                ]
              ],
              "nombre": "el calendario"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Préstamos YTD"
                  },
                  {
                    "resaltada": false,
                    "valor": "desde enero"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escribe la medida."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da en cada uno de los tres meses?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En abril de 2026 aún no hay ninguno. ¿Qué da?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En enero de 2027 hay 30. ¿Qué da ese mes?"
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
    "ensena": "inteligencia-de-tiempo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar la fecha de los pedidos en lugar de la del calendario:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Ventas YTD := TOTALYTD([Ventas], tSales[order_date])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Con order_date, el mes 1 da 500, el 2 da 700 y el 3 queda vacío. Con date, da 500, 1200 y 1200. La columna order_date está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "order_date",
                  "resaltada": true
                },
                {
                  "nombre": "date",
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
                    "resaltada": true,
                    "valor": "500"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "700"
                  },
                  {
                    "resaltada": false,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  },
                  {
                    "resaltada": false,
                    "valor": "1200"
                  }
                ]
              ],
              "nombre": "el mismo resumen"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No acumula. La medida ha cambiado las fechas de tSales, pero el mes de la fila viene de tCalendar, y ese filtro sigue puesto. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "tCalendar[date]"
          },
          {
            "type": "text",
            "value": ": al cambiar las fechas del calendario sí se quita el filtro del mes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/inteligencia-de-tiempo",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La inteligencia de tiempo cambia las fechas que mira una celda. En lugar de «este mes», mira «desde el 1 de enero hasta el final de este mes»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Es lo que hace el marcador de un libro. No dice cuántas páginas leíste hoy: dice por dónde vas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El lunes se leen 30 páginas y el marcador queda en la 30. El martes, 50 y queda en la 80. El miércoles, 20 y queda en la 100. La columna marcador está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "leídas",
                  "resaltada": false
                },
                {
                  "nombre": "marcador",
                  "resaltada": true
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
                    "valor": "30"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  },
                  {
                    "resaltada": true,
                    "valor": "80"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "un libro"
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
            "value": "Hay funciones iguales para el mes (TOTALMTD) y para el trimestre (TOTALQTD)."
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
            "value": "A mostrar en cada mes cuánto se ha vendido desde que empezó el año."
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
            "value": "En un resumen por meses, la medida Ventas da 700 en febrero: lo vendido ese mes. Te preguntan cuánto se lleva vendido en el año. Son los 500 de enero más esos 700, pero la celda de febrero solo ve los pedidos de febrero."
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
            "value": "Si te preguntan «¿cuánto llevamos?», acumula. Si te preguntan «¿cuánto fue este mes?», no."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/totalytd-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/calculate",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tabla-calendario",
      "analisis-de-datos/excel/metricas-de-negocio/acumulado-y-comparacion-con-anterior"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "800: 200 + 600. TOTALYTD solo cambia el filtro de las fechas. El del canal sigue puesto."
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
                    "value": "Préstamos YTD := TOTALYTD([Préstamos], tDias[fecha])"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "enero, 40. febrero, 65. marzo, 100."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "100: es lo que se lleva en el año."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "30, porque el 1 de enero vuelve a empezar."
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
      "inteligencia de tiempo",
      "TOTALYTD"
    ],
    "titulo": "Inteligencia de tiempo"
  },
  "analisis-de-datos/excel/dax-en-excel/medida": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que cambias country por category (categoría), de tProducts. ¿Qué precio medio sale en cada categoría? ¿Y en el total?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Accessories suma 400 y 8 unidades. Electronics suma 1700 y 9 unidades.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "category",
                  "resaltada": false
                },
                {
                  "nombre": "importe",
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
                    "valor": "Accessories"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Electronics"
                  },
                  {
                    "resaltada": false,
                    "valor": "1700"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ]
              ],
              "nombre": "sumas por categoría"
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
                "value": "medida de DAX"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (measure), o medida a secas, es una fórmula de DAX con nombre, guardada en el modelo de datos."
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
                    "value": "Se usa en el área Valores de una tabla dinámica. Excel la calcula de nuevo en cada fila del resumen, solo con los datos de ese grupo, y también en el total."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Dentro de otra fórmula, se escribe su nombre entre corchetes: [Importe total]. Va sin tabla delante, y así se distingue de una columna, como tSales[amount]."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El nombre es solo suyo. No puede ser el de otra medida ni el de una columna de su tabla. Las mayúsculas no cuentan: Vasos y vasos son el mismo nombre."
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
                "value": "Necesitas la medida Importe total de la ficha «DAX en Excel»."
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
                        "value": "Abre la hoja Países de modelo.xlsx y haz clic dentro de la tabla dinámica. En el panel Campos de tabla dinámica (PivotTable Fields), arrastra Clientes desde el área Valores (Values) hasta fuera del panel. La columna desaparece del resumen."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el panel, abre tSales, la tabla de ventas. Las medidas llevan delante el signo fx. Marca el cuadrito de Importe total:"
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
              "descripcion": "El panel Campos de tabla dinámica. En tCustomers está marcado country. En tSales está marcada la medida Importe total, que lleva delante el signo fx. Abajo, Filas tiene country y Valores tiene Importe total.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▾ tCustomers",
                    "☐ name",
                    "☑ country",
                    "▸ tProducts",
                    "▾ tSales",
                    "☐ quantity",
                    "☐ amount",
                    "☑ fx Importe total"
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
                  "valor": "country"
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
                  "valor": "Importe total"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra solo algunas columnas de cada tabla."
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
                        "value": "En la pestaña Power Pivot de la cinta, pulsa Medidas (Measures) y elige Nueva medida:"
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
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Power Pivot elegida en la cinta. Debajo, resaltada, la lista del botón Medidas, con Nueva medida elegida. La otra opción es Administrar medidas.",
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
                  "elegido": "Power Pivot",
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
                    "Power Pivot"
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
                  "valor": "Medidas ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Nueva medida…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Nueva medida…",
                    "Administrar medidas…"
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
                        "value": "En el cuadro Medida (Measure), elige la tabla tSales. Borra el nombre que haya y escribe Unidades. En Fórmula, detrás del signo igual, suma la columna quantity (cantidad). Pulsa Comprobar fórmula (Check Formula) y después Aceptar (OK):"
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
                "id": "excel-medida",
                "nombre": "Excel · Medida",
                "plantilla": "\"titulo\" \"tabla\" \"nombre\" \"descripcion\" \"comprobar\" \"formula\" \"mensaje\" \"categoria\" \"botones\""
              },
              "descripcion": "El cuadro Medida. El nombre de tabla es tSales y el nombre de medida, resaltado, Unidades. La fórmula, resaltada, es =SUM(tSales[quantity]). Un mensaje dice que no hay errores en la fórmula.",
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
                  "valor": "Medida"
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Table name",
                  "es": "Nombre de tabla",
                  "id": "tabla",
                  "prefijo": "Nombre de tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de tabla",
                  "elegido": null,
                  "en": "Measure name",
                  "es": "Nombre de medida",
                  "id": "nombre",
                  "prefijo": "Nombre de medida:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Unidades"
                },
                {
                  "activa": null,
                  "area": "descripcion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de medida",
                  "elegido": null,
                  "en": "Description",
                  "es": "Descripción",
                  "id": "descripcion",
                  "prefijo": "Descripción:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "comprobar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de la fórmula",
                  "elegido": null,
                  "en": "Check button",
                  "es": "Botón de comprobación",
                  "id": "comprobar",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Comprobar fórmula"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=SUM(tSales[quantity])"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la fórmula, al comprobarla",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "No hay errores en la fórmula."
                },
                {
                  "activa": null,
                  "area": "categoria",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la fórmula",
                  "elegido": null,
                  "en": "Category",
                  "es": "Categoría",
                  "id": "categoria",
                  "prefijo": "Categoría:",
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Crea otra medida de la misma manera. Se llama Precio medio y divide las dos anteriores. En Categoría (Category) elige Número (Number) y deja 2 decimales:"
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
                "id": "excel-medida",
                "nombre": "Excel · Medida",
                "plantilla": "\"titulo\" \"tabla\" \"nombre\" \"descripcion\" \"comprobar\" \"formula\" \"mensaje\" \"categoria\" \"botones\""
              },
              "descripcion": "El cuadro Medida. El nombre de medida, resaltado, es Precio medio. La fórmula, resaltada, es =[Importe total] / [Unidades]. En Categoría, resaltada, está elegido Número.",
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
                  "valor": "Medida"
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Table name",
                  "es": "Nombre de tabla",
                  "id": "tabla",
                  "prefijo": "Nombre de tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de tabla",
                  "elegido": null,
                  "en": "Measure name",
                  "es": "Nombre de medida",
                  "id": "nombre",
                  "prefijo": "Nombre de medida:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Precio medio"
                },
                {
                  "activa": null,
                  "area": "descripcion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de medida",
                  "elegido": null,
                  "en": "Description",
                  "es": "Descripción",
                  "id": "descripcion",
                  "prefijo": "Descripción:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "comprobar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de la fórmula",
                  "elegido": null,
                  "en": "Check button",
                  "es": "Botón de comprobación",
                  "id": "comprobar",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Comprobar fórmula"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=[Importe total] / [Unidades]"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la fórmula, al comprobarla",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "categoria",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la fórmula",
                  "elegido": "Número",
                  "en": "Category",
                  "es": "Categoría",
                  "id": "categoria",
                  "prefijo": "Categoría:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "General",
                    "Número",
                    "Moneda"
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el panel, dentro de tSales, comprueba que Unidades y Precio medio están marcadas. Si no lo están, márcalas. En el área Columnas (Columns) aparece un campo llamado Valores (Values). Lo pone Excel cuando hay varias medidas: déjalo ahí."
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
        "id": "analisis-de-datos/excel/dax-en-excel/medida/1",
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
              "descripcion": "La hoja Países con tres medidas. Mexico, importe 1400, 11 unidades y precio medio 127.27. Spain, 400, 5 y 80.00. (en blanco), 300, 1 y 300.00. Total general, 2100, 17 y 123.53.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "dinamica": "A3:D7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Países",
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
                        "value": "Importe total"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Unidades"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "Precio medio"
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
                        "value": "Mexico"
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "11"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": true,
                        "tabla": null,
                        "value": "127.27"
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
                        "value": "Spain"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "5"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "80.00"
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
                        "value": "(en blanco)"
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
                        "value": "1"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "300.00"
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
                        "value": "17"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "123.53"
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
                  "valor": "modelo.xlsx - Excel"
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "127.272727272727"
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
                  "activa": "Países",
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
                    "Países",
                    "Sales",
                    "Calendar",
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
                        "value": "En Mexico se pidieron 11 unidades. 1400 entre 11 son 127.27 por unidad."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Spain, 400 entre 5 son 80. Así que en Mexico se pide más, y también más caro."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El total es 2100 entre 17. No es la suma ni el promedio de las filas de encima: la medida ha dividido otra vez, con todos los pedidos."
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
                "value": "Has escrito la división una sola vez. Guarda el libro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cada medida se puede escribir en dos sitios. En el área de cálculo de Power Pivot se escribe entera, con nombre y "
              },
              {
                "type": "inlineCode",
                "value": ":="
              },
              {
                "type": "text",
                "value": ". En el cuadro Medida, el nombre va en su campo y la fórmula empieza por "
              },
              {
                "type": "inlineCode",
                "value": "="
              },
              {
                "type": "text",
                "value": ". Usa el que prefieras. En las fichas siguientes las verás en la primera forma:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "Unidades := SUM(tSales[quantity])\nPrecio medio := [Importe total] / [Unidades]",
              "language": "dax",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Para corregir una, pulsa Medidas > Administrar medidas (Manage Measures), elígela y pulsa el botón que la abre (Editar, Edit)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Precio medio por unidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una heladería guarda sus ventas en la tabla tHelados de un modelo. Haces una tabla dinámica con dia en Filas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres ventas. Lunes, 4 vasos y 12 de importe. Lunes, 6 vasos y 15. Martes, 5 vasos y 20.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dia",
                  "resaltada": false
                },
                {
                  "nombre": "vasos",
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
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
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
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "tHelados"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "Tres medidas. Importes, la suma de importe. Vasos vendidos, la suma de vasos. Precio por vaso, una entre otra.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Importes"
                  },
                  {
                    "resaltada": false,
                    "valor": "suma de importe"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Vasos vendidos"
                  },
                  {
                    "resaltada": false,
                    "valor": "suma de vasos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Precio por vaso"
                  },
                  {
                    "resaltada": false,
                    "valor": "una entre otra"
                  }
                ]
              ],
              "nombre": "las medidas que quieres"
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
                    "value": "Escribe las tres medidas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da la medida Precio por vaso el lunes, el martes y en el total?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien dice que el total debería ser 3.35, el promedio de los dos días. ¿Por qué no lo es?"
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
    "ensena": "medida",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir en la fórmula los números que ves en pantalla:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Precio medio := 2100 / 17",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el total acierta, pero repite lo mismo en todos los países. En la figura, la columna «números» es esa medida, y la columna «nombres», la que divide [Importe total] entre [Unidades]:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con los números escritos, la medida da 123.53 en Mexico, en Spain y en (en blanco). Con los nombres da 127.27, 80.00 y 300.00. La columna números está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "país",
                  "resaltada": false
                },
                {
                  "nombre": "números",
                  "resaltada": true
                },
                {
                  "nombre": "nombres",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  },
                  {
                    "resaltada": true,
                    "valor": "123.53"
                  },
                  {
                    "resaltada": false,
                    "valor": "127.27"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  },
                  {
                    "resaltada": true,
                    "valor": "123.53"
                  },
                  {
                    "resaltada": false,
                    "valor": "80.00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(en blanco)"
                  },
                  {
                    "resaltada": true,
                    "valor": "123.53"
                  },
                  {
                    "resaltada": false,
                    "valor": "300.00"
                  }
                ]
              ],
              "nombre": "Precio medio"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los números escritos a mano no cambian de una fila a otra. [Importe total] y [Unidades] sí cambian: escribe esos nombres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/medida",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una medida es una cuenta con nombre que Excel repite en cada fila del resumen. Como tiene nombre, puedes usarla para escribir otras cuentas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En un recetario, la receta de la sopa dice «un litro de caldo». No explica cómo se hace: para eso está la receta del caldo. Si mejoras el caldo, mejora la sopa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos recetas, la del caldo y la de los fideos, llevan con una flecha a la receta de la sopa, que usa las dos.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "receta del caldo"
                },
                {
                  "rotulo": "receta de los fideos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "receta del caldo",
                  "hasta": "receta de la sopa",
                  "rotulo": ""
                },
                {
                  "desde": "receta de los fideos",
                  "hasta": "receta de la sopa",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "receta de la sopa"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "receta del caldo → receta de la sopa",
            "receta de los fideos → receta de la sopa"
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
            "value": "Cuando pones en Valores una columna como amount (importe), Excel también crea una medida, y le pone el nombre él. Se llama medida implícita (implicit measure):"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Suma de amount la crea Excel. Importe total la creas tú.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "medida",
                  "resaltada": false
                },
                {
                  "nombre": "quién la crea",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Suma de amount"
                  },
                  {
                    "resaltada": false,
                    "valor": "Excel"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Importe total"
                  },
                  {
                    "resaltada": false,
                    "valor": "tú"
                  }
                ]
              ],
              "nombre": "dos medidas para sumar amount"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dan lo mismo, pero la de Excel tiene la fórmula fija. Si quieres cambiarla o usarla con comodidad dentro de otra, escribe la tuya."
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
            "value": "A poner tus propias cuentas en una tabla dinámica y a usar unas dentro de otras."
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
            "value": "Mexico suma 1400 y Spain, 400. ¿Es que en Mexico se compran cosas más caras o solo que se compran más? Para saberlo necesitas el precio medio de cada unidad: el importe dividido entre las unidades."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Esa división hay que hacerla en cada país y también en el total. No quieres escribirla cuatro veces."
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
            "value": "Escribe primero las sumas y ponles nombre. Las divisiones se hacen después, con esos nombres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-una-medida-en-power-pivot-d3cc1495-b4e5-48e7-ba98-163022a71198",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/definicion",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Accessories, 50: 400 entre 8. Electronics, 188.89: 1700 entre 9. El total sigue en 123.53, porque los pedidos son los mismos. No has tenido que cambiar ninguna fórmula."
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
                    "value": "Las tres medidas:"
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
          "code": "Importes := SUM(tHelados[importe])\nVasos vendidos := SUM(tHelados[vasos])\nPrecio por vaso := [Importes] / [Vasos vendidos]",
          "language": "dax",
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
                    "value": "lunes, 2.70: 27 entre 10. martes, 4: 20 entre 5. Total, 3.13: 47 entre 15."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Porque el lunes se vendieron 10 vasos y el martes, 5. La medida divide el importe entero entre todos los vasos, así que el lunes pesa más."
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
    "terminos": [
      "medida de DAX",
      "Medida de DAX",
      "medidas de DAX"
    ],
    "titulo": "Medida de DAX"
  },
  "analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que arrastras status (estado) al área Columnas. Cada celda tendrá entonces dos filtros. ¿Qué sale en el cruce de Online con completed (completado)? ¿Y en el de Store con cancelled (cancelado)?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los ocho pedidos en orden. Online completed 200. Store completed 300. Online cancelled 600. Online completed 300. Store completed 100. Online completed 200. Store pending 300. Online completed 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "channel",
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
                    "valor": "Online"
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
                    "valor": "Store"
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
                    "valor": "Online"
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
                    "resaltada": false,
                    "valor": "Online"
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
                    "valor": "Store"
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
                    "valor": "Online"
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
                    "valor": "Store"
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
                    "valor": "Online"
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
              "nombre": "los ocho pedidos"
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
                "value": "contexto de filtro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (filter context) es el conjunto de filtros que decide qué filas del modelo entran en una cuenta. Primero se apartan las filas que no cumplen. Después se calcula la medida con las que quedan. Si no queda ninguna, la celda sale vacía."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una tabla dinámica, los filtros salen de:"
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
                    "value": "el rótulo de la fila en la que está la celda;"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "el rótulo de su columna, si hay algún campo en Columnas;"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "los campos del área Filtros y las segmentaciones de datos."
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
            "value": "La última fila, la del total general, no tiene el filtro de ningún rótulo de fila, así que cuenta los pedidos de todos. Los demás filtros, si los hay, siguen puestos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los filtros siguen las relaciones del lado «uno» al lado «varios». Por eso el país, que está en tCustomers, aparta pedidos de tSales."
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
                "value": "El canal es por dónde se hizo el pedido: Online, por internet, o Store, en la tienda."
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
                        "value": "Ve a la hoja Países de modelo.xlsx y haz clic en una celda vacía, fuera de la tabla dinámica. En la pestaña Insertar (Insert), pulsa la flecha de Tabla dinámica y elige Del modelo de datos (From Data Model). Elige que vaya a una hoja nueva y confirma (Aceptar, OK)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz doble clic en la pestaña de la hoja nueva, escribe Canales y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el panel, abre tSales, la tabla de ventas. Marca channel (canal) y la medida Importe total:"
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
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel y la medida Importe total. Abajo, Filas tiene channel y Valores tiene Importe total.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☐ status",
                    "☑ channel",
                    "☑ fx Importe total"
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
                  "valor": "channel"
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
                  "valor": "Importe total"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra solo una parte de tSales."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro/1",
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
              "descripcion": "La hoja Canales. Online suma 1400 y Store, 700. El total general es 2100.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Importe total"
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "1400"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "Estas son las filas que cuenta cada celda:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "En la celda Online entran los pedidos 101 con 200, 103 con 600, 104 con 300, 106 con 200 y 108 con 100. En la celda Store entran 102 con 300, 105 con 100 y 107 con 300.",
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
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "103"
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
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "106"
                      },
                      {
                        "resaltada": false,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "108"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      }
                    ]
                  ],
                  "nombre": "celda Online"
                },
                {
                  "columnas": [
                    {
                      "nombre": "order_id",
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
                        "valor": "102"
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
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "107"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ]
                  ],
                  "nombre": "celda Store"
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
                        "value": "En la celda de Online, el rótulo aparta los pedidos de la tienda. Quedan cinco, y SUM suma esos cinco: 1400."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la de Store quedan los otros tres: 700."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el total general no se aparta ninguno. SUM suma los ocho: 2100."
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
                "value": "La medida no ha cambiado. Cambian las filas que le llegan."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro: las fichas siguientes usan la hoja Canales."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mostrar el importe total por canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio tiene en su modelo la tabla tClases y esta medida:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Asistentes := SUM(tClases[personas])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Cuatro clases. Yoga por la mañana, 12 personas. Yoga por la tarde, 8. Baile por la tarde, 20. Baile por la tarde, 15.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "clase",
                  "resaltada": false
                },
                {
                  "nombre": "turno",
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
                    "valor": "yoga"
                  },
                  {
                    "resaltada": false,
                    "valor": "mañana"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "yoga"
                  },
                  {
                    "resaltada": false,
                    "valor": "tarde"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "baile"
                  },
                  {
                    "resaltada": false,
                    "valor": "tarde"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "baile"
                  },
                  {
                    "resaltada": false,
                    "valor": "tarde"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ]
              ],
              "nombre": "tClases"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones clase en Filas y turno en Columnas."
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
                    "value": "¿Qué filtros tiene la celda de yoga y tarde? ¿Qué número sale?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué sale en la celda de baile y mañana?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué filtros tiene la última celda de la fila de baile, la de la columna Total general? ¿Qué número sale?"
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
    "ensena": "contexto-de-filtro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Filtrar la hoja de ventas (Sales) y esperar que cambie el resumen. El filtro de la hoja solo esconde filas ahí. El modelo conserva los ocho pedidos, y la medida Importe total sigue en 2100, aunque actualices."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para dejar fuera unos pedidos, pon el filtro en la tabla dinámica: en el área Filtros o con una segmentación de datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El contexto de filtro son las condiciones que deciden qué filas cuenta una medida en cada celda del resumen."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una fiesta preguntas «¿cuántos son?». En la cocina contestan 3 y en el jardín, 8. La pregunta es siempre la misma. Lo que cambia es dónde la haces, y ese sitio decide a quién se cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La misma pregunta en tres sitios. En la cocina, 3. En el jardín, 8. En toda la casa, 11.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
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
                    "valor": "cocina"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jardín"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "toda la casa"
                  },
                  {
                    "resaltada": false,
                    "valor": "11"
                  }
                ]
              ],
              "nombre": "¿cuántos son?"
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
            "value": "A explicar por qué una medida con una sola fórmula da un número distinto en cada celda de la tabla dinámica."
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
            "value": "La fórmula de la medida Importe total no dice nada de países: suma una columna y ya está. Sin embargo, dio 1400 en un país, 400 en otro y 2100 en el total."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si sabes qué filas cuenta cada celda, puedes comprobar cualquier número del resumen."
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
            "value": "Ante un número raro, haz dos preguntas: ¿qué filtros tiene su celda? ¿Qué filas quedan?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/contexto-de-las-f%C3%B3rmulas-dax-2728fae0-8309-45b6-9d32-1d600440a7ad",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/medida",
      "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Online con completed, 800: 200 + 300 + 200 + 100. Solo entran los pedidos que cumplen las dos cosas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En Store con cancelled no hay ningún pedido, y la celda queda vacía."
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
                    "value": "Dos: clase igual a yoga y turno igual a tarde. Queda una fila y sale 8."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Queda vacía, porque no hay baile por la mañana."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Uno solo: clase igual a baile. El turno ya no filtra. Sale 35, que es 20 + 15."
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
      "contexto de filtro",
      "contextos de filtro"
    ],
    "titulo": "Contexto de filtro"
  },
  "analisis-de-datos/excel/dax-en-excel/rankx": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar el libro, que pones name (nombre), de tCustomers, en Filas y escribes esta medida:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Ranking cliente := RANKX(ALL(tCustomers[name]), [Importe total], , DESC, Skip)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Ana suma 1000. Eva no tiene pedidos. Leo suma 300. Luis, 400. Marta, 400.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "name",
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
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "1000"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ]
              ],
              "nombre": "Importe total"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué puesto sale para cada cliente? ¿Qué cambiaría con Dense?"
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
                "value": "RANKX"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " calcula una medida para cada rival de una tabla y da el puesto que ocupa entre ellos la fila del resumen:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "RANKX(rivales, [medida], , orden, empates)",
          "language": "dax",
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
                    "value": "rivales: la tabla con todos los que compiten. Suele ser "
                  },
                  {
                    "type": "inlineCode",
                    "value": "ALL(tabla[columna])"
                  },
                  {
                    "type": "text",
                    "value": ", que aquí no es un filtro: da una lista con todos los valores de esa columna, sin repetir. Sin ALL, en cada celda solo quedaría uno."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "[medida]: lo que se compara."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El tercer argumento casi nunca se usa. Se deja vacío, y por eso hay dos comas seguidas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "orden: qué valor es el primero."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "empates: qué puesto viene después de dos iguales."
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
          "descripcion": "El orden. Con DESC el primero es el mayor. Con ASC, el menor. Los empates. Con Dense, después de un empate va el número siguiente. Con Skip se saltan los empatados.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "es el primero",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "DESC"
                  },
                  {
                    "resaltada": false,
                    "valor": "el mayor"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ASC"
                  },
                  {
                    "resaltada": false,
                    "valor": "el menor"
                  }
                ]
              ],
              "nombre": "orden"
            },
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "después de un empate",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Dense"
                  },
                  {
                    "resaltada": false,
                    "valor": "el número siguiente"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Skip"
                  },
                  {
                    "resaltada": false,
                    "valor": "salta los empatados"
                  }
                ]
              ],
              "nombre": "empates"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Así quedan los puestos después de un empate:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Inés, 9 puntos, puesto 1 en los dos. Raúl y Sara, 7 puntos, puesto 2 en los dos. Omar, 5 puntos, puesto 3 con Dense y 4 con Skip. La fila de Omar está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "puntos",
                  "resaltada": false
                },
                {
                  "nombre": "Dense",
                  "resaltada": false
                },
                {
                  "nombre": "Skip",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Inés"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Raúl"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Omar"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "después de un empate"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Skip cuenta a todos los que van por delante y suma uno. Dense cuenta a los empatados como si fueran uno solo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si no escribes ni el orden ni los empates, Excel usa DESC y Skip. Un rival sin datos cuenta como 0."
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
                "value": "Un ranking es una clasificación por puestos."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX»:"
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
              "code": "Ranking canal := RANKX(ALL(tSales[channel]), [Ventas], , DESC, Dense)",
              "language": "dax",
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
                        "type": "inlineCode",
                        "value": "ALL(tSales[channel])"
                      },
                      {
                        "type": "text",
                        "value": " son los rivales: todos los canales, Online y Store."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "[Ventas] es lo que se compara. DESC pone primero al que más vende."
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel, deja marcadas channel (canal), Ventas y Ranking canal. Quita la marca de Participación canal:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. En tSales están marcados channel, Ventas y Ranking canal. Participación canal no está marcada. Abajo, Filas tiene channel y Valores, Ventas y Ranking canal.",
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
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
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
                    "▸ tCalendar",
                    "▸ tCustomers",
                    "▸ tProducts",
                    "▾ tSales",
                    "☑ channel",
                    "☑ fx Ventas",
                    "☐ fx Participación canal",
                    "☑ fx Ranking canal"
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
                  "valor": "channel"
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
                  "valor": [
                    "Ventas",
                    "Ranking canal"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/dax-en-excel/rankx/1",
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
              "descripcion": "La hoja Canales. Online, 800 y puesto 1. Store, 400 y puesto 2. Total general, 1200 y 1.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Ventas"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ranking canal"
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
                        "selected": false,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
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
                        "value": "400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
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
                        "value": "1200"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                        "value": "En la celda de Online compara 800 con los dos canales, 800 y 400. Nadie lo supera: puesto 1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la de Store compara 400 con los mismos dos. Uno lo supera: puesto 2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el total sale 1, pero no significa nada. El total no compite: compara 1200 con cada canal y nadie lo supera."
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
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Puesto de cada canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería tiene la medida Vendidos y pone producto en Filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Bollo, 40. Empanada, 25. Pan, 90. Rosca, 40.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "Vendidos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "bollo"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "empanada"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "rosca"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "ventas del día"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna es tVentas[producto]. Quieres esta medida:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La medida se llama Puesto y da 1 para el producto más vendido.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Puesto"
                  },
                  {
                    "resaltada": false,
                    "valor": "1 para el más vendido"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escríbela con Skip."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué puesto sale en cada producto?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Y con Dense?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué cambias para que el puesto 1 sea el menos vendido?"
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
    "ensena": "rankx",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar la medida en un resumen que no tiene a esos rivales en Filas. Pones la medida Ranking canal en el resumen por país:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Mexico, 800 y puesto 1. Spain, 400 y puesto 1. En blanco, sin ventas y puesto 1. La columna puesto está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "país",
                  "resaltada": false
                },
                {
                  "nombre": "Ventas",
                  "resaltada": false
                },
                {
                  "nombre": "puesto",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  },
                  {
                    "resaltada": false,
                    "valor": "800"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(en blanco)"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "por país"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Todos salen primeros. Los rivales siguen siendo los canales: en Mexico, la medida compara 800 con lo que Mexico compró en cada canal, 400 y 400. Nadie lo supera. Para un puesto por país, los rivales tienen que ser los países:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Ranking país := RANKX(ALL(tCustomers[country]), [Ventas], , DESC, Dense)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/rankx",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "RANKX compara a cada uno con todos sus rivales y dice qué puesto le toca."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber tu puesto en un concurso no hace falta ordenar a nadie. Cuentas cuántos tienen más puntos que tú y sumas uno."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Inés tiene 9 puntos, nadie la supera y es la 1. Omar tiene 5, le superan dos y es el 3. Raúl tiene 7, le supera uno y es el 2. La columna puesto está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "puntos",
                  "resaltada": false
                },
                {
                  "nombre": "más que yo",
                  "resaltada": false
                },
                {
                  "nombre": "puesto",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Inés"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Omar"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Raúl"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "concurso"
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
            "value": "A mostrar en el resumen qué puesto ocupa cada fila según una medida."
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
            "value": "Con dos canales se ve enseguida cuál vende más. Con veinte vendedores en orden alfabético, no. Podrías ordenar la tabla por ventas, pero entonces cuesta encontrar a cada uno. Quieres las dos cosas: la lista como está y, al lado, el puesto."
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
            "value": "Si todos salen primeros, mira quiénes son los rivales."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/rankx-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/all-y-removefilters"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ana, 1. Luis y Marta, 2. Leo, 4, porque hay tres por delante. Eva, 5: sin pedidos cuenta como 0 y queda la última."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con Dense, Leo pasa a 3 y Eva a 4. Los demás siguen igual."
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
                    "value": "La medida:"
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
          "code": "Puesto := RANKX(ALL(tVentas[producto]), [Vendidos], , DESC, Skip)",
          "language": "dax",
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
                    "value": "pan, 1. bollo y rosca, 2. empanada, 4."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Solo cambia empanada, que pasa a 3."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "DESC por ASC. empanada pasa a ser el 1."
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
    "terminos": [
      "RANKX"
    ],
    "titulo": "RANKX"
  },
  "analisis-de-datos/excel/dax-en-excel/related": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta columna, añadida a tSales, responde a la pregunta del principio. unit_price es el precio cobrado y price, el del catálogo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=tSales[unit_price] - RELATED(tProducts[price])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Los ocho pedidos con su producto y su precio cobrado. Los de P1, a 100. Los de P2, a 300. Los de P3, a 50. En el catálogo, P1 vale 100, P2 300 y P3 50.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "product_id",
                  "resaltada": false
                },
                {
                  "nombre": "unit_price",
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
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "P2"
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
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "P2"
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
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "pedidos"
            },
            {
              "columnas": [
                {
                  "nombre": "product_id",
                  "resaltada": false
                },
                {
                  "nombre": "price",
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
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "catálogo"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué sale en el pedido 105? ¿Se cobró algún pedido a otro precio?"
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
                "value": "RELATED"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " da el valor de una columna de otra tabla para la fila que se está calculando. Su único argumento es esa columna:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "RELATED(otra_tabla[columna])",
          "language": "dax",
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
                    "value": "Las dos tablas tienen que estar unidas por una relación. No dices qué código comparar, porque eso ya está en la relación."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Necesita contexto de fila. Funciona en una columna calculada del modelo y dentro de SUMX."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Va del lado «varios» al lado «uno»: del pedido a su producto. Cada pedido tiene un solo producto, así que la respuesta es una sola."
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
                        "value": "En modelo.xlsx, pulsa Power Pivot > Administrar (Manage) y haz clic abajo en la pestaña tSales."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en la primera casilla de Agregar columna (Add Column), la última de la derecha. Escribe esta fórmula y pulsa Entrar. category es la categoría:"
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
              "code": "=RELATED(tProducts[category])",
              "language": "dax",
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
                        "value": "Haz doble clic en el nombre de la columna nueva, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "categoria"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/dax-en-excel/related/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con los ocho pedidos y la columna categoria. 101, P1, Electronics. 102, P2, Electronics. 103, P2, Electronics. 104, P1, Electronics. 105, P3, Accessories. 106, P3, Accessories. 107, P2, Electronics. 108, P3, Accessories.",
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
                    "nombre": "product_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "categoria",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "P1"
                    },
                    {
                      "valor": "Electronics"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "P2"
                    },
                    {
                      "valor": "Electronics"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "P2"
                    },
                    {
                      "valor": "Electronics"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "P1"
                    },
                    {
                      "valor": "Electronics"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "P3"
                    },
                    {
                      "valor": "Accessories"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "P3"
                    },
                    {
                      "valor": "Accessories"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "P2"
                    },
                    {
                      "valor": "Electronics"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "P3"
                    },
                    {
                      "valor": "Accessories"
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
                  "valor": "Power Pivot para Excel"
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
                    "Diseñar",
                    "Avanzadas"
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
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "=RELATED(tProducts[category])"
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
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tSales",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers",
                    "tProducts",
                    "tCalendar"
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
                "value": "La figura muestra 3 columnas. Cada fila ha buscado su código en tProducts:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "P1 y P2 son de Electronics. P3 es de Accessories.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "product_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "category",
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
                        "valor": "Electronics"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P2"
                      },
                      {
                        "resaltada": false,
                        "valor": "Electronics"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Accessories"
                      }
                    ]
                  ],
                  "nombre": "tProducts"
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
                        "value": "El pedido 101 es de P1, y P1 es de Electronics (electrónica)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El 105 es de P3, que es de Accessories (accesorios)."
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
                "value": "Para resumir por categoría no necesitas esta columna: basta con marcar category, de tProducts, en el panel. RELATED hace falta cuando es una fórmula la que usa el dato."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra la ventana de Power Pivot y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Traer categoría a tSales"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un cine tiene dos tablas en su modelo, unidas por la columna sala:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres compras de entradas. Sala A, 4 personas. Sala B, 2. Sala A, 3. En tSalas, la sala A cuesta 5 y la B, 8.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "sala",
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
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "tEntradas"
            },
            {
              "columnas": [
                {
                  "nombre": "sala",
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
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "tSalas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "La medida se llama Cobrado y da lo que pagaron todas las compras juntas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Cobrado"
                  },
                  {
                    "resaltada": false,
                    "valor": "lo que pagaron todos"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escribe una columna de tEntradas con lo que pagó cada compra."
                  }
                ],
                "tipo": "texto"
              }
            ],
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
                    "value": "Quieres solo el total, sin añadir ninguna columna. Escribe la medida. ¿Cuánto da?"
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
    "ensena": "related",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pedir el dato en el otro sentido. En la tabla tProducts escribes:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=RELATED(tSales[order_date])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna queda en error. P1 tiene dos pedidos con dos fechas (order_date), y RELATED no sabe cuál darte. Solo puede ir hacia el lado «uno». Si quieres un dato de todos los pedidos de cada producto, escribe una medida y pon product_name (nombre) en Filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/related",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "RELATED sigue la relación hasta la otra tabla y vuelve con el dato que le pides."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En un guardarropa, tu ficha tiene un número. Quien atiende va con ese número a las perchas y te trae tu abrigo. Tú no le explicas cómo buscarlo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La ficha de Rosa tiene el número 14 y la de Iván, el 3. En la percha 3 hay una chaqueta gris y en la 14, un abrigo azul. Están resaltadas la ficha de Rosa y la percha 14.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "percha",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": true,
                    "valor": "14"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "fichas"
            },
            {
              "columnas": [
                {
                  "nombre": "percha",
                  "resaltada": false
                },
                {
                  "nombre": "prenda",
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
                    "valor": "chaqueta gris"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "14"
                  },
                  {
                    "resaltada": true,
                    "valor": "abrigo azul"
                  }
                ]
              ],
              "nombre": "perchas"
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
            "value": "Si el código no está en la otra tabla, RELATED deja la celda vacía. No da un error."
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
            "value": "A traer a cada fila de una tabla un dato que está en otra, siguiendo la relación que las une."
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
            "value": "¿Se cobró algún pedido a un precio distinto del catálogo? El precio cobrado está en tSales, la tabla de ventas. El del catálogo está en tProducts, la de productos. Para compararlos en cada pedido, los dos tienen que estar en la misma fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la tabla dinámica las relaciones trabajan solas. En una fórmula que va fila por fila, el dato de la otra tabla hay que pedirlo."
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
            "value": "Muchos pueden preguntar a uno. Uno no puede preguntar a muchos y esperar una sola respuesta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/related-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/sumx",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el 105 sale 0: se cobró a 50 y P3 vale 50. En los otros siete también sale 0, así que ninguno se cobró a un precio distinto. Una cifra distinta de 0 señalaría el pedido que hay que revisar."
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
                    "value": "=tEntradas[personas] * RELATED(tSalas[precio])"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "20, 16 y 15: 4 × 5, 2 × 8 y 3 × 5."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Da 51, que es 20 + 16 + 15:"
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
          "code": "Cobrado := SUMX(tEntradas, tEntradas[personas] * RELATED(tSalas[precio]))",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "RELATED"
    ],
    "titulo": "RELATED"
  },
  "analisis-de-datos/excel/dax-en-excel/sumx": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Enviar cada unidad cuesta 20. ¿Qué da esta medida en la fila de Store?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Envío := SUMX(tSales, tSales[quantity] * 20)",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "SUMX"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " recorre una tabla fila por fila, hace una cuenta en cada fila y suma los resultados. Lleva dos argumentos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "SUMX(tabla, cuenta de cada fila)",
          "language": "dax",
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
                    "value": "La tabla que recorre es la que deja el contexto de filtro. En la celda de Online, solo los pedidos por internet."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Dentro del segundo argumento sí hay contexto de fila: el nombre de una columna da el valor de esa fila."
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
            "value": "Las funciones que trabajan así se llaman "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "iteradores"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (iterators). Muchas terminan en X, como la que calcula un promedio de la misma manera (AVERAGEX)."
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
                "value": "La columna amount (importe) de tSales ya trae el resultado, así que servirá para comprobar la cuenta."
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
                        "value": "En modelo.xlsx, crea esta medida en la tabla tSales, como en la ficha «Medida de DAX». En el cuadro Medida, lo que va antes de "
                      },
                      {
                        "type": "inlineCode",
                        "value": ":="
                      },
                      {
                        "type": "text",
                        "value": " se escribe en el campo del nombre, y lo de después, en Fórmula, detrás del signo igual. quantity es la cantidad y unit_price, el precio de cada unidad:"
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
              "code": "Importe calculado := SUMX(tSales, tSales[quantity] * tSales[unit_price])",
              "language": "dax",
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
                        "value": "El primer argumento, tSales, es la tabla que recorre."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El segundo multiplica cantidad y precio. Es la cuenta que hace en cada fila."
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
                        "value": "En la hoja Canales, haz clic en la tabla dinámica. En el panel, dentro de tSales, marca Importe calculado si no está marcada."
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
        "id": "analisis-de-datos/excel/dax-en-excel/sumx/1",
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
              "descripcion": "La hoja Canales con dos medidas iguales. Online, 1400 y 1400. Store, 700 y 700. Total general, 2100 y 2100.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Canales",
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
                        "value": "Importe total"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Importe calculado"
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
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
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
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": true,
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
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "700"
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
                  "activa": "Canales",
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
                    "Canales",
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "En la celda de Store, SUMX recorre los tres pedidos de la tienda:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Pedido 102, 1 por 300, 300. Pedido 105, 2 por 50, 100. Pedido 107, 1 por 300, 300. La suma es 700. La columna línea está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "pedido",
                      "resaltada": false
                    },
                    {
                      "nombre": "cantidad",
                      "resaltada": false
                    },
                    {
                      "nombre": "precio",
                      "resaltada": false
                    },
                    {
                      "nombre": "línea",
                      "resaltada": true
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
                        "valor": "105"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "107"
                      },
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
                        "valor": "suma"
                      },
                      {
                        "resaltada": false,
                        "valor": ""
                      },
                      {
                        "resaltada": false,
                        "valor": ""
                      },
                      {
                        "resaltada": true,
                        "valor": "700"
                      }
                    ]
                  ],
                  "nombre": "la celda de Store"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los 300, 100 y 300 no quedan guardados en ningún sitio. SUMX los calcula, los suma y solo deja el 700."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las dos medidas coinciden en todas las filas. Quita la marca de Importe calculado para que el resumen no repita columnas y guarda el libro. La medida sigue en el modelo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar importes calculados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una imprenta tiene la tabla tTrabajos en su modelo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres trabajos. Bar, 100 hojas a 2. Bar, 10 hojas a 5. Escuela, 50 hojas a 3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cliente",
                  "resaltada": false
                },
                {
                  "nombre": "hojas",
                  "resaltada": false
                },
                {
                  "nombre": "precio_hoja",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "bar"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "bar"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "escuela"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "tTrabajos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "La medida se llama Cobro y da el importe total.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Cobro"
                  },
                  {
                    "resaltada": false,
                    "valor": "el importe total"
                  }
                ]
              ],
              "nombre": "la medida que quieres"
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
                    "value": "Escribe la medida."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da para el bar, para la escuela y en el total?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué daría multiplicar las dos sumas en el total?"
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
    "ensena": "sumx",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar primero y multiplicar después:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Importe := SUM(tSales[quantity]) * SUM(tSales[unit_price])",
          "language": "dax",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "La suma de quantity es 17. La suma de unit_price es 1250. 17 por 1250 son 21250, resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "paso",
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
                    "valor": "suma de quantity"
                  },
                  {
                    "resaltada": false,
                    "valor": "17"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "suma de unit_price"
                  },
                  {
                    "resaltada": false,
                    "valor": "1250"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "17 × 1250"
                  },
                  {
                    "resaltada": true,
                    "valor": "21250"
                  }
                ]
              ],
              "nombre": "sumar y luego multiplicar"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sale 21250 en lugar de 2100. Multiplica todas las unidades por todos los precios, como si cada unidad costara los ocho precios juntos. La multiplicación tiene que ir dentro de SUMX, antes de sumar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dax-en-excel/sumx",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "SUMX hace la cuenta línea por línea y al final suma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Es lo que hace quien cobra en una tienda: en cada línea multiplica la cantidad por el precio, lo apunta y, al terminar, suma lo apuntado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Pan, 2 por 3, 6. Leche, 4 por 2, 8. Queso, 1 por 9, 9. El total es 23, la suma de las tres líneas. La columna línea está resaltada.",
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
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "línea",
                  "resaltada": true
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
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "leche"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "queso"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  },
                  {
                    "resaltada": true,
                    "valor": "23"
                  }
                ]
              ],
              "nombre": "la cuenta de la tienda"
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
            "value": "A hacer una cuenta en cada fila de una tabla y sumar los resultados con una sola medida."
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
            "value": "Una lista de pedidos dice cuántas unidades se piden y a qué precio, pero no el importe. Quieres el importe total. Puedes añadir una columna calculada del modelo y sumarla. Pero entonces guardas miles de números que nadie va a mirar, solo para obtener uno."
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
            "value": "Si el orden correcto es «multiplicar en cada línea y luego sumar», necesitas la X."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dax/sumx-function-dax",
    "requiere": [
      "analisis-de-datos/excel/dax-en-excel/contexto-de-fila",
      "analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 80. Los pedidos de la tienda tienen 1, 2 y 1 unidades. Fila por fila son 20, 40 y 20, que suman 80."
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
                    "value": "Cobro := SUMX(tTrabajos, tTrabajos[hojas] * tTrabajos[precio_hoja])"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "bar, 250: 200 + 50. escuela, 150. Total, 400."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "1600: 160 hojas por 10, la suma de los tres precios. No es lo que se cobra."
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
      "SUMX",
      "iterador",
      "iteradores"
    ],
    "titulo": "SUMX"
  }
};
