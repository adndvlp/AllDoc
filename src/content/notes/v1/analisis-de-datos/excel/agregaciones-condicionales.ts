// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/agregaciones-condicionales/averageif-y-averageifs": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si se completa también el pedido de tienda pendiente de 300, ¿cómo calcularías la nueva media?"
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
            "value": "AVERAGEIF (PROMEDIO.SI) usa un rango, un criterio y, si hace falta, otro rango para la media. AVERAGEIFS (PROMEDIO.SI.CONJUNTO) comienza por los valores que promediará y admite varias parejas de rango y criterio. La media usa solo los valores numéricos seleccionados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para incluir todos los pedidos de tienda, "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGEIF(tSales[channel],\"Store\",tSales[amount])"
          },
          {
            "type": "text",
            "value": " suma 300, 100 y 300 y divide entre tres. Da aproximadamente 233.33. En el ejemplo añadiremos el requisito de que estén completados."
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
                        "value": "En la hoja Sales, la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " recoge los importes de la tabla tSales. Mira solo los que tengan Store (tienda) en el canal (channel) y completed (completado) en el estado (status)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A451 de Scratch, escribe primero la referencia de importes. Añade el canal y el estado, cada uno seguido de su criterio entre comillas. Pulsa Entrar y selecciona A451."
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
              "code": "=AVERAGEIFS(tSales[amount],tSales[channel],\"Store\",tSales[status],\"completed\")",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/averageif-y-averageifs/1",
              "exampleTitle": "Calcular la compra media en tienda",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/averageif-y-averageifs/1",
        "resultado": [
          {
            "datos": {
              "code": "200",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A451 muestra 200. Con A451 seleccionada, la barra de fórmulas muestra =AVERAGEIFS(tSales[amount],tSales[channel],\"Store\",tSales[status],\"completed\").",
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
                        "ref": "A451",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B451",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 451
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A452",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B452",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 452
                  }
                ],
                "selection": "A451",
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
                  "valor": "A451"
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
                  "valor": "=AVERAGEIFS(tSales[amount],tSales[channel],\"Store\",tSales[status],\"completed\")"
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
                "value": "La suma es 300 + 100 = 400. Se divide entre los dos pedidos que aportaron esas cantidades. La media es 200."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular la compra media en tienda"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Calcula con un único criterio la media de todos los pedidos por internet (Online)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "promedio-condicional",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con un estado inexistente, "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGEIF(tSales[status],\"x\",tSales[amount])"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": ". No hay importes que promediar. Comprueba la escritura del criterio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con dos pedidos, la media es 400 entre 2. Sin pedidos, el divisor es cero y aparece el aviso #DIV/0! de la fila resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "suma",
                  "resaltada": false
                },
                {
                  "nombre": "pedidos",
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
                    "valor": "400"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "0"
                  },
                  {
                    "resaltada": true,
                    "valor": "0"
                  },
                  {
                    "resaltada": true,
                    "valor": "#DIV/0!"
                  }
                ]
              ],
              "nombre": "media y número de pedidos"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/averageif-y-averageifs",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para calcular la media o promedio, suma los importes de los recibos válidos y divide el total entre el número de esos recibos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las dos filas resaltadas son de tienda (Store) y están completadas (completed). Los importes 300 y 100 suman 400. El pedido pendiente de tienda queda fuera.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "status",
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
                    "valor": "completed"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Store"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cancelled"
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
                    "valor": "completed"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Store"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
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
                    "valor": "pending"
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
                    "valor": "completed"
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
              "nombre": "Sales"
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
            "value": "A calcular un promedio solo entre las filas que cumplen los requisitos."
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
            "value": "La tienda quiere conocer el importe medio de los pedidos completados. Una operación pendiente no debería alterar esa media."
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
            "value": "Al justificar una media menciona también cuántos datos entraron en la división."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/averageifs-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La suma subiría a 700 y se repartiría entre tres pedidos. La nueva media sería aproximadamente 233.33."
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
            "value": "=AVERAGEIF(tSales[channel],\"Online\",tSales[amount])"
          },
          {
            "type": "text",
            "value": " da 280. Los cinco importes suman 1400 y 1400 entre 5 es 280."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "AVERAGEIF",
      "AVERAGEIFS",
      "PROMEDIO.SI",
      "PROMEDIO.SI.CONJUNTO"
    ],
    "titulo": "AVERAGEIF y AVERAGEIFS"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/countif": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin cambiar los datos, imagina que también se cancelan los pedidos 104 y 105. En ese caso, ¿qué cuenta dará la fórmula?"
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
            "value": "COUNTIF (CONTAR.SI) recibe un rango y un criterio. Devuelve el número de celdas que cumplen la prueba. Cada coincidencia aporta una unidad."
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
                        "value": "Busca en el estado de tSales la palabra inglesa cancelled, que significa cancelado."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A431 de Scratch escribe la referencia estructurada del estado y después la palabra entre comillas. Pulsa Entrar y vuelve a A431."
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
              "code": "=COUNTIF(tSales[status],\"cancelled\")",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/countif/1",
              "exampleTitle": "Contar pedidos cancelados",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/countif/1",
        "resultado": [
          {
            "datos": {
              "code": "1",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A431 muestra 1. Con A431 seleccionada, la barra de fórmulas muestra =COUNTIF(tSales[status],\"cancelled\").",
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
                        "ref": "A431",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B431",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 431
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A432",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B432",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 432
                  }
                ],
                "selection": "A431",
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
                  "valor": "A431"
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
                  "valor": "=COUNTIF(tSales[status],\"cancelled\")"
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
                "value": "Solo el pedido 103 lleva ese estado. La respuesta es 1, aunque su importe sea 600."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar pedidos cancelados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuántos pedidos se completaron en la tabla original? En la tabla se identifican con completed."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-countif",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=COUNTIF(tSales[status],\"cancelado\")"
          },
          {
            "type": "text",
            "value": " devuelve 0. Las celdas guardan el texto en inglés. Copia el valor que figura en la tabla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/countif",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada vez que el estado coincide haz una marca. Al terminar, cuenta las marcas aunque los importes sean distintos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El número de pedido (order_id) 103 es el único que lleva cancelled, cancelado, en la columna de estado (status). Está resaltado.",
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
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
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
              "nombre": "Sales"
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
            "value": "A contar las veces que aparece un dato."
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
            "value": "Debes llamar a quienes cancelaron. Antes de consultar los nombres, necesitas saber cuántos pedidos hay que revisar."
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
            "value": "Una coincidencia equivale a una marca. El tamaño del pedido queda fuera de la cuenta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/use-the-countif-function-in-microsoft-excel",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La fórmula dará 3. Se suman dos coincidencias a la que ya había."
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
            "value": "=COUNTIF(tSales[status],\"completed\")"
          },
          {
            "type": "text",
            "value": " da 6. Los pedidos 101, 102, 104, 105, 106 y 108 cumplen el criterio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNTIF",
      "CONTAR.SI"
    ],
    "titulo": "COUNTIF"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/countifs": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si se completa el pedido 107 de tienda (Store), ¿cuántos recibos de internet se suman?"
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
            "value": "COUNTIFS (CONTAR.SI.CONJUNTO) toma parejas de rango y criterio. Los rangos deben tener igual número de filas y columnas. Compara posiciones correspondientes y cuenta cada posición donde todas las condiciones son verdaderas."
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
                        "value": "En la hoja Sales, la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[status]"
                      },
                      {
                        "type": "text",
                        "value": " abarca los estados de la tabla tSales. La columna channel indica el canal. Busca completed (completado) y Online (por internet) en la misma fila."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe en A441 de Scratch cada columna seguida de su criterio entre comillas. Pulsa Entrar y selecciona A441."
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
              "code": "=COUNTIFS(tSales[status],\"completed\",tSales[channel],\"Online\")",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/countifs/1",
              "exampleTitle": "Contar pedidos completados por internet",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/countifs/1",
        "resultado": [
          {
            "datos": {
              "code": "4",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A441 muestra 4. Con A441 seleccionada, la barra de fórmulas muestra =COUNTIFS(tSales[status],\"completed\",tSales[channel],\"Online\").",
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
                        "ref": "A441",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B441",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 441
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A442",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B442",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 442
                  }
                ],
                "selection": "A441",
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
                  "valor": "A441"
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
                  "valor": "=COUNTIFS(tSales[status],\"completed\",tSales[channel],\"Online\")"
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
                "value": "Hay cinco pedidos por internet. El 103 está cancelado y quedan cuatro completados. Cada uno genera un recibo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar pedidos completados por internet"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la tabla original, sustituye Online por Store en la fórmula y conserva el requisito de completado. ¿Qué pedidos cuentas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-countifs",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=COUNTIFS(tSales[status],\"completed\",tSales[status],\"cancelled\")"
          },
          {
            "type": "text",
            "value": " da 0. Un mismo estado no puede ser completado y cancelado. Para admitir cualquiera de esos dos estados, suma dos recuentos con COUNTIF."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/countifs",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Recorre cada fila de izquierda a derecha. Marca la fila una sola vez si encuentras las dos respuestas que buscas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los pedidos (order_id) resaltados 101, 104, 106 y 108 comparten el estado completed y el canal Online. El 103 coincide solo en el canal.",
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
                  "nombre": "channel",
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
                    "valor": "Online"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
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
                    "valor": "Online"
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
                    "valor": "Online"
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
                    "valor": "Store"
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
                    "valor": "Online"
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
                    "valor": "Store"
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
                    "valor": "Online"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A contar las filas que reúnen varios requisitos."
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
            "value": "Para preparar los recibos necesitas saber cuántos pedidos por internet se completaron. Los cancelados no requieren recibo."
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
            "value": "Lee cada pareja como un requisito adicional sobre la misma fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/countifs-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ninguno. El estado cambia, pero el canal de ese pedido sigue siendo tienda. El recuento permanece en 4."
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
            "value": "=COUNTIFS(tSales[status],\"completed\",tSales[channel],\"Store\")"
          },
          {
            "type": "text",
            "value": " da 2. Solo 102 y 105 reúnen las dos condiciones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNTIFS",
      "CONTAR.SI.CONJUNTO"
    ],
    "titulo": "COUNTIFS"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si sustituyes 300 por la referencia "
          },
          {
            "type": "inlineCode",
            "value": "Sales!I2"
          },
          {
            "type": "text",
            "value": ", cuyo valor es 200, ¿cuántas filas aceptas?"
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
            "value": "En el criterio de COUNTIF, escribe el signo de comparación entre comillas. El operador "
          },
          {
            "type": "inlineCode",
            "value": "&"
          },
          {
            "type": "text",
            "value": " une el signo y un número o referencia. Cada letra, cifra, espacio o signo es un carácter. Un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "comodín"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " ocupa el lugar de caracteres. "
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": " admite cero o más y "
          },
          {
            "type": "inlineCode",
            "value": "?"
          },
          {
            "type": "text",
            "value": " admite uno. Para buscar el propio asterisco escribe "
          },
          {
            "type": "inlineCode",
            "value": "~*"
          },
          {
            "type": "text",
            "value": " y para buscar el signo de interrogación escribe "
          },
          {
            "type": "inlineCode",
            "value": "~?"
          },
          {
            "type": "text",
            "value": "."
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
              "descripcion": "Se resaltan los pedidos 102, 103, 104 y 107. Sus importes son 300, 600, 300 y 300.",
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
                        "resaltada": true,
                        "valor": "102"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "103"
                      },
                      {
                        "resaltada": true,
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
                        "resaltada": true,
                        "valor": "107"
                      },
                      {
                        "resaltada": true,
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
                  "nombre": "Sales"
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
                        "value": "En la hoja Sales, la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " indica la columna de importes de la tabla tSales. Busca los que lleguen a 300."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A471 de Scratch escribe COUNTIF y une "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\">=\""
                      },
                      {
                        "type": "text",
                        "value": " con 300 mediante "
                      },
                      {
                        "type": "inlineCode",
                        "value": "&"
                      },
                      {
                        "type": "text",
                        "value": ". Pulsa Entrar y selecciona A471."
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
              "code": "=COUNTIF(tSales[amount],\">=\"&300)",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines/1",
              "exampleTitle": "Contar importes de 300 o más",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines/1",
        "resultado": [
          {
            "datos": {
              "code": "4",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A471 muestra 4. Con A471 seleccionada, la barra de fórmulas muestra =COUNTIF(tSales[amount],\">=\"&300).",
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
                        "ref": "A471",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B471",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 471
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A472",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B472",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 472
                  }
                ],
                "selection": "A471",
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
                  "valor": "A471"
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
                  "valor": "=COUNTIF(tSales[amount],\">=\"&300)"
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
                "value": "Tres pedidos de 300 y uno de 600 alcanzan el mínimo. Se cuentan cuatro filas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar importes de 300 o más"
      },
      {
        "contenido": [
          {
            "datos": {
              "descripcion": "Los números de contacto (lead_id) 1, 3 y 5 tienen correos que comienzan por ana. Los de luis y eva comienzan por otras letras.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "lead_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "email",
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
                        "resaltada": true,
                        "valor": "ana@example.com"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "luis@example.com"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "3"
                      },
                      {
                        "resaltada": true,
                        "valor": "ana@example.com"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "eva@example.com"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "5"
                      },
                      {
                        "resaltada": true,
                        "valor": "ana@example.com"
                      }
                    ]
                  ],
                  "nombre": "Leads"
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
                        "value": "En la hoja Leads, la tabla tLeads guarda contactos. Su columna email contiene los correos. Busca las primeras tres letras ana."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A475 de Scratch escribe el criterio entre comillas con un asterisco a la derecha. Pulsa Entrar y selecciona A475."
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
              "code": "=COUNTIF(tLeads[email],\"ana*\")",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines/2",
              "exampleTitle": "Contar correos que empiezan por ana",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines/2",
        "resultado": [
          {
            "datos": {
              "code": "3",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A475 muestra 3. Con A475 seleccionada, la barra de fórmulas muestra =COUNTIF(tLeads[email],\"ana*\").",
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
                        "ref": "A475",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B475",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 475
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A476",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B476",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 476
                  }
                ],
                "selection": "A475",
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
                  "valor": "A475"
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
                  "valor": "=COUNTIF(tLeads[email],\"ana*\")"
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
                "value": "Hay tres filas que empiezan por ana. Aunque la misma dirección se repite, COUNTIF cuenta cada celda que coincide."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar correos que empiezan por ana"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la tabla de correos cuenta las filas con direcciones que tienen exactamente tres caracteres antes del signo @. ¿Qué criterio necesitas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "patrones-de-criterio",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=COUNTIF(tSales[amount],\">300\")"
          },
          {
            "type": "text",
            "value": " da 1 porque excluye los tres importes iguales a 300. Usa "
          },
          {
            "type": "inlineCode",
            "value": "\">=300\""
          },
          {
            "type": "text",
            "value": " para incluir el límite."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/criterios-operadores-y-comodines",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un criterio puede funcionar como una barrera de altura o como una palabra a la que le faltan letras."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El límite resaltado admite el 300. El asterisco acepta cualquier continuación y el signo de interrogación exige un solo carácter.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "criterio",
                  "resaltada": false
                },
                {
                  "nombre": "acepta",
                  "resaltada": false
                },
                {
                  "nombre": "descarta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": ">=300"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  },
                  {
                    "resaltada": true,
                    "valor": "299"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana*"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana1"
                  },
                  {
                    "resaltada": false,
                    "valor": "eva"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "an?"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana1"
                  }
                ]
              ],
              "nombre": "pistas"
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
            "value": "A escribir criterios que expresan un límite o una parte del texto."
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
            "value": "A veces buscas importes desde una cifra y otras veces solo conoces el inicio de una dirección de correo. ¿Cómo escribes esas dos pistas?"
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
            "value": "Lee el criterio ya unido y comprueba si acepta un caso justo en el borde."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/use-the-countif-function-in-microsoft-excel",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seis. A las cuatro anteriores se suman las dos de 200. El criterio cambiará si cambia I2."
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
            "value": "=COUNTIF(tLeads[email],\"???@*\")"
          },
          {
            "type": "text",
            "value": " devuelve 4. Los tres signos piden tres caracteres, después viene @ y el asterisco admite el resto. Entran las tres filas de ana y la de eva. El nombre luis tiene cuatro letras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "comodín",
      "comodines",
      "criterio variable",
      "carácter",
      "caracteres"
    ],
    "titulo": "Criterios, operadores y comodines"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/definicion": {
    "anticipa": [
      "funcion-sumif"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin editar la tabla, imagina que se completa el pedido pendiente de 300. En ese caso, ¿qué total se verá?"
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
                "value": "agregación condicional"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " resume los valores que pasan una prueba. La regla para admitirlos se llama criterio. La función SUMIF (SUMAR.SI) permite sumar con un criterio."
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
              "descripcion": "Los números de pedido (order_id) resaltados son 101, 102, 104, 105, 106 y 108. Los importes de 103 y 107 se excluyen por su estado.",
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
                  "nombre": "Sales"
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
                        "value": "En Sales, la tabla de Excel tSales contiene el estado (status) y el importe (amount). Busca completed, que significa «completado». Descarta cancelled (cancelado) y pending (pendiente)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A401 de Scratch escribe la fórmula. Cada referencia estructurada usa el nombre de la tabla y la columna entre corchetes. Primero indica dónde mirar, después qué buscar entre comillas y por último qué sumar. Pulsa Entrar y vuelve a A401."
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
              "code": "=SUMIF(tSales[status],\"completed\",tSales[amount])",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/definicion/1",
              "exampleTitle": "Sumar solo pedidos completados",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "1200",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A401 muestra 1200. Con A401 seleccionada, la barra de fórmulas muestra =SUMIF(tSales[status],\"completed\",tSales[amount]).",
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
                        "ref": "A401",
                        "selected": true,
                        "tabla": null,
                        "value": "1200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B401",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 401
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A402",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B402",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 402
                  }
                ],
                "selection": "A401",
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
                  "valor": "A401"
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
                  "valor": "=SUMIF(tSales[status],\"completed\",tSales[amount])"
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
                "value": "Los seis importes elegidos suman 200 + 300 + 300 + 100 + 200 + 100 = 1200. La venta de 600 y la de 300 pendiente siguen en la tabla."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar solo pedidos completados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia el criterio para averiguar cuánto se canceló. ¿Qué fórmula y qué total obtienes?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "agregacion-condicional",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=SUM(tSales[amount])"
          },
          {
            "type": "text",
            "value": " arroja 2100. Incluye 600 cancelados y 300 pendientes porque no comprueba el estado. Aplica el criterio antes de sumar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagínate marcando las líneas pagadas de una cuenta. Al final sumas las cantidades de esas líneas y dejas las otras a la vista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las filas resaltadas suman 80 más 20, es decir, 100. El pedido cancelado de 40 se conserva, pero queda fuera de la suma.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "situación",
                  "resaltada": false
                },
                {
                  "nombre": "importe",
                  "resaltada": false
                },
                {
                  "nombre": "¿sumar?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "completado"
                  },
                  {
                    "resaltada": true,
                    "valor": "80"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cancelado"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "completado"
                  },
                  {
                    "resaltada": true,
                    "valor": "20"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "estado y venta"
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
            "value": "El botón de práctica coloca la primera fórmula en A1 de Scratch y la segunda, si la hay, en A11. Los pasos indican otras celdas para guardar los ejemplos en tu libro."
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
            "value": "A decidir qué filas participan en un cálculo sin borrar las demás."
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
            "value": "El informe de ventas incluye pedidos cancelados y pendientes. Para comunicar cuánto se vendió quieres reunir solo los importes de los pedidos completados."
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
            "value": "Decide qué filas merecen entrar y después qué cantidad aporta cada una."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sumif-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se verá 1500. Al cambiar su estado, la fila aporta 300 a los 1200 anteriores."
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
            "value": "=SUMIF(tSales[status],\"cancelled\",tSales[amount])"
          },
          {
            "type": "text",
            "value": " da 600. Solo una fila tiene ese estado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "agregación condicional",
      "agregaciones condicionales",
      "criterio",
      "criterios"
    ],
    "titulo": "Agregaciones condicionales"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/minifs-y-maxifs": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el pedido cancelado de 600 pasara a completado, ¿cuál de los dos resultados cambiaría?"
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
            "value": "MINIFS (MIN.SI.CONJUNTO) busca el menor valor y MAXIFS (MAX.SI.CONJUNTO) el mayor entre las filas que cumplen todos los criterios. Ambas reciben el rango numérico seguido de parejas de rango y criterio."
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
                        "value": "En la hoja Sales, localiza la tabla tSales. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " señala la columna de importes. Busca las filas con estado (status) igual a completed (completado)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A461 y A462 de Scratch, escribe una fórmula por celda. Usa los mismos argumentos en ambas y cambia la función para pasar del mínimo al máximo. Pulsa Entrar tras cada línea y selecciona A462."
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
              "code": "=MINIFS(tSales[amount],tSales[status],\"completed\")\n=MAXIFS(tSales[amount],tSales[status],\"completed\")",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/minifs-y-maxifs/1",
              "exampleTitle": "Localizar el menor y el mayor importe completado",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/minifs-y-maxifs/1",
        "resultado": [
          {
            "datos": {
              "code": "100\n300",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A461 muestra 100 y A462 muestra 300. Con A462 seleccionada, la barra de fórmulas muestra =MAXIFS(tSales[amount],tSales[status],\"completed\").",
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
                        "ref": "A461",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B461",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 461
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A462",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B462",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 462
                  }
                ],
                "selection": "A462",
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
                  "valor": "A462"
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
                  "valor": "=MAXIFS(tSales[amount],tSales[status],\"completed\")"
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
                "value": "Al comparar 200, 300, 300, 100, 200 y 100, el menor es 100 y el mayor es 300. Que se repitan no altera los extremos. La práctica usa A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Localizar el menor y el mayor importe completado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca ambos extremos entre las compras por internet (Online en la columna channel), sea cual sea su estado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "extremos-condicionales",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=MINIFS(tSales[amount],tSales[status],\"x\")"
          },
          {
            "type": "text",
            "value": " da 0 sin ninguna coincidencia. Antes de informar de una venta gratuita, cuenta las filas con el mismo criterio mediante COUNTIF."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/minifs-y-maxifs",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Aparta las filas que no cumplen el requisito y compara solo las cifras que quedan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Se resaltan los pedidos completados. En la columna amount, el menor de sus importes es 100 y el mayor 300. El de 600 está cancelado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "status",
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Store"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cancelled"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Store"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pending"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A encontrar los dos extremos de un conjunto de pedidos elegidos."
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
            "value": "Al informar del mayor pedido completado, alguien propone 600. Debes comprobar si esa venta llegó a completarse y cuál fue la menor."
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
            "value": "Fija el conjunto de filas antes de interpretar su menor o mayor valor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/minifs-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo el máximo subiría a 600. Se conservan los dos importes de 100."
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
            "value": "=MINIFS(tSales[amount],tSales[channel],\"Online\")"
          },
          {
            "type": "text",
            "value": " devuelve 100 y "
          },
          {
            "type": "inlineCode",
            "value": "=MAXIFS(tSales[amount],tSales[channel],\"Online\")"
          },
          {
            "type": "text",
            "value": " devuelve 600. Ahora sí se incluye la compra cancelada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "MINIFS",
      "MAXIFS",
      "MIN.SI.CONJUNTO",
      "MAX.SI.CONJUNTO"
    ],
    "titulo": "MINIFS y MAXIFS"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/sumif": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin editar la tabla, imagina que el pedido por internet de 600 cambia a tienda. ¿Seguirá siendo 1400 el total por internet?"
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
            "value": "SUMIF compara las celdas del primer rango con el segundo argumento, el criterio. El tercer argumento es el rango de cantidades que se suman en las posiciones elegidas. Si lo omites, suma en el primer rango."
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
                        "value": "En tSales, identifica la columna channel (canal) y la columna amount (importe). El texto Online indica un pedido por internet. El único pedido cancelado de ese canal vale 600."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A411 de Scratch, escribe las referencias estructuradas en ese orden, con el texto buscado entre comillas en medio. Pulsa Entrar y selecciona A411."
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
              "code": "=SUMIF(tSales[channel],\"Online\",tSales[amount])",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/sumif/1",
              "exampleTitle": "Sumar los pedidos por internet",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/sumif/1",
        "resultado": [
          {
            "datos": {
              "code": "1400",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A411 muestra 1400. Con A411 seleccionada, la barra de fórmulas muestra =SUMIF(tSales[channel],\"Online\",tSales[amount]).",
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
                        "ref": "A411",
                        "selected": true,
                        "tabla": null,
                        "value": "1400"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B411",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 411
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A412",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B412",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 412
                  }
                ],
                "selection": "A411",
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
                  "valor": "A411"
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
                  "valor": "=SUMIF(tSales[channel],\"Online\",tSales[amount])"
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
                "value": "Las cinco filas por internet dan 200 + 600 + 300 + 200 + 100 = 1400. Incluso el pedido cancelado de 600 cuenta porque solo se mira el canal."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar los pedidos por internet"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la tabla original, el otro canal se llama Store. Suma sus importes y comprueba si ambos canales explican los 2100 de la tabla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-sumif",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=SUMIF(tSales[channel],\"Online\")"
          },
          {
            "type": "text",
            "value": " devuelve 0. Encuentra el canal, pero intenta sumar textos. Añade la columna de importes al final."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/sumif",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Recorre el canal de venta con un dedo y sigue la misma fila hasta su importe. Si el canal coincide, suma ese importe."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la columna channel, Online significa por internet y Store significa en tienda. Resaltan las cinco filas de internet. Sus importes (amount) son 200, 600, 300, 200 y 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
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
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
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
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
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
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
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
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A sumar una columna según lo que indica otra."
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
            "value": "Quieres comparar los pedidos recibidos por internet con los recibidos en tienda. Esta vez interesan todos los pedidos, cualquiera que sea su estado."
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
            "value": "El primer rango responde dónde buscar. El último responde de dónde sacar las cantidades."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sumif-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Bajará a 800. Se resta 600 porque su fila deja de cumplir la condición."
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
            "value": "=SUMIF(tSales[channel],\"Store\",tSales[amount])"
          },
          {
            "type": "text",
            "value": " da 700 al sumar 300 + 100 + 300. Con los 1400 del otro canal se recuperan los 2100."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUMIF",
      "SUMAR.SI"
    ],
    "titulo": "SUMIF"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/sumifs": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si intercambias las dos parejas completas, ¿cuánto obtienes?"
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
            "value": "SUMIFS (SUMAR.SI.CONJUNTO) recibe primero el rango que se sumará. Después recibe parejas de rango y criterio. Solo aporta su importe la fila que supera todas las pruebas."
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
                        "value": "En la hoja Sales, busca la tabla tSales. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " abarca los importes. Localiza también el canal (channel) y el estado (status)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A421 de Scratch empieza por los importes. Escribe después la pareja de canal con Online y la de estado con completed. Pon los textos entre comillas. Pulsa Entrar y selecciona A421."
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
              "code": "=SUMIFS(tSales[amount],tSales[channel],\"Online\",tSales[status],\"completed\")",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/sumifs/1",
              "exampleTitle": "Sumar ventas completadas por internet",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/sumifs/1",
        "resultado": [
          {
            "datos": {
              "code": "800",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A421 muestra 800. Con A421 seleccionada, la barra de fórmulas muestra =SUMIFS(tSales[amount],tSales[channel],\"Online\",tSales[status],\"completed\").",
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
                        "ref": "A421",
                        "selected": true,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B421",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 421
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A422",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B422",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 422
                  }
                ],
                "selection": "A421",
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
                  "valor": "A421"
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
                  "valor": "=SUMIFS(tSales[amount],tSales[channel],\"Online\",tSales[status],\"completed\")"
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
                "value": "Los cuatro importes suman 200 + 300 + 200 + 100 = 800. El pedido por internet de 600 tiene estado cancelled (cancelado) y queda fuera. El estado pending significa pendiente y Store indica una tienda."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar ventas completadas por internet"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para la tienda (Store), calcula solo lo completado. ¿Qué cifra corresponde?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-sumifs",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con solo la pareja del canal obtienes 1400 porque entran también los 600 cancelados. Comprueba que cada requisito tenga su rango y su valor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/sumifs",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos puertas seguidas. Primero pasan los pedidos por internet y después solo los completados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las filas resaltadas reúnen Online (por internet) en channel, el canal, y completed (completado) en status, el estado. Sus importes, en amount, son 200, 300, 200 y 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "status",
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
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
                    "valor": "cancelled"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pending"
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
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A calcular el total de los pedidos que cumplen varias condiciones a la vez."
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
            "value": "Los pedidos por internet suman 1400. Uno se canceló. Necesitas aislar lo que se completó por ese canal."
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
            "value": "Antes de escribir las condiciones de SUMIFS, apunta qué quieres sumar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sumifs-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Obtienes 800. Cada fila debe cumplir las dos condiciones, independientemente de cuál pruebes primero."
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
            "value": "=SUMIFS(tSales[amount],tSales[channel],\"Store\",tSales[status],\"completed\")"
          },
          {
            "type": "text",
            "value": " suma 300 y 100. Da 400 porque el otro importe de 300 en tienda sigue pendiente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUMIFS",
      "SUMAR.SI.CONJUNTO"
    ],
    "titulo": "SUMIFS"
  },
  "analisis-de-datos/excel/agregaciones-condicionales/sumproduct": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si en la primera fila pasas de dos a tres unidades y conservas el precio, ¿cuánto da ahora el total?"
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
            "value": "SUMPRODUCT (SUMAPRODUCTO) multiplica los valores que ocupan la misma posición en rangos de igual tamaño y suma los productos. Con dos columnas, cada pareja está en la misma fila."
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
                        "value": "En tSales sigue de arriba abajo las columnas quantity (unidades) y unit_price (precio por unidad)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A481 de Scratch escribe la función con ambas referencias estructuradas separadas por una coma. Pulsa Entrar y selecciona A481."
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
              "code": "=SUMPRODUCT(tSales[quantity],tSales[unit_price])",
              "exampleId": "analisis-de-datos/excel/agregaciones-condicionales/sumproduct/1",
              "exampleTitle": "Calcular el importe desde las unidades",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones-condicionales/sumproduct/1",
        "resultado": [
          {
            "datos": {
              "code": "2100",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A481 muestra 2100. Con A481 seleccionada, la barra de fórmulas muestra =SUMPRODUCT(tSales[quantity],tSales[unit_price]).",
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
                        "ref": "A481",
                        "selected": true,
                        "tabla": null,
                        "value": "2100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B481",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 481
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A482",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B482",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 482
                  }
                ],
                "selection": "A481",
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
                  "valor": "A481"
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
                  "valor": "=SUMPRODUCT(tSales[quantity],tSales[unit_price])"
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
                "value": "Las ocho multiplicaciones dan 200, 300, 600, 300, 100, 200, 300 y 100. Al reunirlas obtienes 2100. Se incluyeron todos los estados."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular el importe desde las unidades"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales, E5:E6 guarda 3 y 2 unidades. F5:F6 guarda precios de 100 y 50. ¿Cómo calculas el total de esas dos filas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-sumproduct",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=SUMPRODUCT(Sales!E2:E3,Sales!F2:F4)"
          },
          {
            "type": "text",
            "value": " produce "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": " (error de valor). Hay dos cantidades para tres precios. Usa los mismos límites de fila en ambos rangos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones-condicionales/sumproduct",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Como en un recibo, resuelve cada línea antes de sumar. Dos artículos de 100 y uno de 300 cuestan juntos 500."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las dos primeras filas resaltadas muestran dos unidades a 100 y una a 300. La cantidad se llama quantity y el precio por unidad se llama unit_price.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quantity",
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
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "1"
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
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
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
                    "valor": "50"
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
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A calcular un total multiplicando cada cantidad por su propio precio."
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
            "value": "Te dan las unidades y el precio de cada artículo. Necesitas comprobar el total de los pedidos antes de separar los estados."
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
            "value": "Cada pareja produce un importe. Sumar las columnas por separado pierde esas parejas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sumproduct-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora da 2200. La unidad adicional suma 100 al importe anterior."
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
            "value": "=SUMPRODUCT(Sales!E5:E6,Sales!F5:F6)"
          },
          {
            "type": "text",
            "value": " devuelve 400. La primera fila aporta 3 por 100 y la segunda 2 por 50."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUMPRODUCT",
      "SUMAPRODUCTO"
    ],
    "titulo": "SUMPRODUCT"
  }
};
