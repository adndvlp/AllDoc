// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes 200 clientes. A 10 les falta el teléfono y a 150, el apodo. ¿Qué completitud tiene cada columna? Vas a llamarlos a todos. ¿Cuál de las dos te preocupa?"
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
                "value": "completitud"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (completeness) de una columna es la parte de sus filas que tiene dato:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "completitud = celdas con dato ÷ filas"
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
                "value": "campo obligatorio"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (required field) es una columna que no puede quedar vacía para lo que vas a hacer. La misma columna puede serlo en un trabajo y no en otro. La clave principal lo es siempre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La completitud solo mira si hay algo escrito. No dice si es correcto."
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
              "descripcion": "Los cinco clientes de tCustomers. Ana, Mexico. Luis, Mexico. Marta, Spain. Leo, sin país. Eva, Mexico. Está resaltado Leo.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "name",
                      "resaltada": false
                    },
                    {
                      "nombre": "country",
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
                        "valor": "Mexico"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Luis"
                      },
                      {
                        "resaltada": false,
                        "valor": "Mexico"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Marta"
                      },
                      {
                        "resaltada": false,
                        "valor": "Spain"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": true,
                        "valor": "(vacío)"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      },
                      {
                        "resaltada": false,
                        "valor": "Mexico"
                      }
                    ]
                  ],
                  "nombre": "Customers, tabla tCustomers"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En tCustomers, country es el país del cliente. Quieres saber cuántos faltan y qué parte está llena."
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
                        "value": "En ventas.xlsx, abre Scratch y ve a A2531 con el cuadro de nombres."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe la primera fórmula en A2531 y la segunda en A2532. Pulsa Entrar después de cada una y vuelve a seleccionar A2532."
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
              "code": "=COUNTBLANK(tCustomers[country])\n=COUNTA(tCustomers[country])/ROWS(tCustomers[country])",
              "exampleId": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos/1",
              "exampleTitle": "Controlar países faltantes",
              "language": "excel",
              "probar": true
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
                        "children": [
                          {
                            "type": "text",
                            "value": "COUNTBLANK"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (CONTAR.BLANCO) cuenta las celdas vacías."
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
                            "value": "COUNTA"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (CONTARA) cuenta las que tienen dato y "
                      },
                      {
                        "children": [
                          {
                            "type": "text",
                            "value": "ROWS"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (FILAS), todas las filas. Al dividir sale la completitud."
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
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos/1",
        "resultado": [
          {
            "datos": {
              "code": "1\n0.8",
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
              "descripcion": "Excel en la hoja Scratch. A2531 muestra 1 y A2532, seleccionada, muestra 0.8. La barra de fórmulas contiene =COUNTA(tCustomers[country])/ROWS(tCustomers[country]).",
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
                        "ref": "A2531",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2531",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2531
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2532",
                        "selected": true,
                        "tabla": null,
                        "value": "0.8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2532",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2532
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2533",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2533",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2533
                  }
                ],
                "selection": "A2532",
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
                  "valor": "A2532"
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
                  "valor": "=COUNTA(tCustomers[country])/ROWS(tCustomers[country])"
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
                "value": "Falta un país, y la columna está llena al 80 %: 4 de 5. Para un reporte por país, country es un campo obligatorio, así que hay que preguntarle a Leo. Para mandarles un correo a todos, no haría falta."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Controlar países faltantes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una veterinaria guarda esta tabla. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco mascotas con su peso y la fecha de su vacuna. Luna, 12, 2026-03-02. Toby, sin peso, 2026-04-10. Nube, 4, pendiente. Rocky, 20, sin nada en vacuna. Kira, 8, 2026-05-21.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mascota",
                  "resaltada": false
                },
                {
                  "nombre": "peso",
                  "resaltada": false
                },
                {
                  "nombre": "vacuna",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Luna"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026-03-02"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Toby"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026-04-10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Nube"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "pendiente"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Rocky"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Kira"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026-05-21"
                  }
                ]
              ],
              "nombre": "mascotas"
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
                    "value": "¿Qué completitud tiene la columna peso?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Y vacuna, si la mides con COUNTA?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué parte de las mascotas tiene de verdad una fecha de vacuna?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Para que la columna vacuna dé ese resultado, ¿la medirías con COUNTA o con COUNT (CONTAR)? ¿Por qué?"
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
    "ensena": "completitud",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Llenar los huecos con «sin dato» para que la tabla se vea terminada. Si escribes «sin dato» en el país de Leo, COUNTBLANK da 0 y la completitud sube a 1, el 100 %. Sigues sin saber el país."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: para las dos funciones, «sin dato» es un dato como cualquier otro. Deja la celda vacía. Si la tabla ya te llegó así, cuenta esos textos con "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTIF(tCustomers[country],\"sin dato\")"
          },
          {
            "type": "text",
            "value": " y réstalos de lo que da COUNTA antes de dividir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la inscripción a una carrera, las casillas con asterisco hay que llenarlas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La inscripción de Rui. En nombre, con asterisco, escribió Rui. El teléfono, con asterisco, está vacío. El apodo, sin asterisco, también está vacío. Está resaltado el teléfono.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "casilla",
                  "resaltada": false
                },
                {
                  "nombre": "escribió",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "nombre *"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rui"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "teléfono *"
                  },
                  {
                    "resaltada": true,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "apodo"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ]
              ],
              "nombre": "inscripción de Rui"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay dos casillas vacías y solo una es un problema. Sin el teléfono no se le puede avisar si cambia la hora de salida. Sin el apodo se corre igual."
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
            "value": "A medir qué parte de una columna está llena y a decidir si lo que falta importa."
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
            "value": "Vas a repartir las ventas por país. Un cliente no tiene país. Su compra no cabe en ningún país de tu reporte, y eso hay que saberlo antes de entregarlo, no después."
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
            "value": "Mide la completitud cada vez que te llegue un archivo nuevo. Si ayer era 95 % y hoy es 60 %, pregunta qué cambió al enviarlo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality-rules",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/counta-y-countblank",
      "analisis-de-datos/excel/agregaciones/count",
      "analisis-de-datos/excel/nulos-tipos-y-errores/definicion",
      "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion"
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
                    "value": "Teléfono: 190 de 200, el 95 %."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Apodo: 50 de 200, el 25 %."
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
            "value": "Te preocupa el teléfono, aunque su porcentaje sea mucho más alto. Para llamar es un campo obligatorio, y a 10 clientes no podrás llamarlos."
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
                    "value": "4 de 5, el 80 %. Falta Toby."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "También 4 de 5, el 80 %: COUNTA cuenta «pendiente»."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "3 de 5, el 60 %. Nube está pendiente y Rocky, vacío."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Con COUNT. Para Excel una fecha es un número y «pendiente», no. Da 3 ÷ 5 = 0.6."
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
      "completitud",
      "campo obligatorio",
      "campos obligatorios"
    ],
    "titulo": "Completitud"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/control-de-errores-y-excepciones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que no pegaste los valores y escribiste las notas junto a la fórmula. Mañana Rosa paga los 20, y en la hoja Cruce el encargo 3 pasa a tener diferencia 0. ¿Qué filas quedan en la lista? ¿Al lado de cuál queda «recordárselo a Rosa»?"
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
                "value": "lista de excepciones"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (exception report) contiene solo las filas que no pasaron un control. Sirve para revisarlas y tiene tres reglas:"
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
                        "value": "Aparta, no borra:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " los datos originales se quedan como están hasta que sepas qué pasó."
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
                        "value": "Dice qué decidiste:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " cada fila lleva al lado qué hay que hacer con ella."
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
                        "value": "Avisa si está vacía:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " muestra Ninguna. Así sabes que el control se hizo."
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
                        "value": "Abre encargos.xlsx, añade una hoja y llámala Excepciones. En la fila 1 escribe encargo, lista, banco y diferencia."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A2 escribe esta fórmula y pulsa Entrar. Vuelve a seleccionar A2."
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
              "code": "=FILTER(Cruce!A2:D8,Cruce!D2:D8<>0,\"Ninguna\")",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "FILTER (FILTRAR) mira la columna diferencia de la hoja Cruce y devuelve las filas donde no vale 0. El signo "
              },
              {
                "type": "inlineCode",
                "value": "<>"
              },
              {
                "type": "text",
                "value": " quiere decir distinto de, y la palabra falta también es distinta de 0. El último dato es lo que muestra si no hay ninguna."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/control-de-errores-y-excepciones/1",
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
              "descripcion": "La hoja Excepciones. Encargo 2, 45, 54, -9. Encargo 3, 20, falta, falta. Encargo 7, falta, 15, falta. A2 está seleccionada y su fórmula es =FILTER(Cruce!A2:D8,Cruce!D2:D8<>0,\"Ninguna\").",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Excepciones",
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
                        "value": "encargo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "lista"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "banco"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "diferencia"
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
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "45"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "54"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "-9"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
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
                        "value": "7"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  }
                ],
                "selection": "A2",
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
                  "valor": "encargos.xlsx - Excel"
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
                  "valor": "=FILTER(Cruce!A2:D8,Cruce!D2:D8<>0,\"Ninguna\")"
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
                  "activa": "Excepciones",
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
                    "Clientes",
                    "Encargos",
                    "Banco",
                    "Cruce",
                    "Excepciones"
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
                "value": "De siete filas quedan tres. Las otras cuatro pasaron este control."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Falta apuntar qué haces con cada una. Antes, cambia la fórmula por sus valores: selecciona A2:D4, pulsa Ctrl+C y haz clic en A2. Abre la flecha ▾ del botón Pegar (pestaña Inicio), elige Pegado especial, marca Valores y pulsa el botón de aceptar."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Ahora escribe decisión en E1 y, debajo, lo que decidas. Para saber de quién es un encargo, busca el código del cliente en la hoja Encargos y su nombre en la hoja Clientes:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Las decisiones. Encargo 2, devolver 9 a Iván. Encargo 3, recordárselo a Rosa. Encargo 7, preguntar de quién es.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "encargo",
                      "resaltada": false
                    },
                    {
                      "nombre": "decisión",
                      "resaltada": false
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
                        "valor": "devolver 9 a Iván"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "recordárselo a Rosa"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "7"
                      },
                      {
                        "resaltada": false,
                        "valor": "preguntar de quién es"
                      }
                    ]
                  ],
                  "nombre": "Excepciones"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Pegar los valores importa. Con la fórmula, la lista cambia sola cuando cambian los datos, pero lo que escribes en la columna E se queda quieto. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar los encargos que no cuadran"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un hotel cobra entre 10 y 90 por noche. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco habitaciones con su precio. 101, 25. 102, 2. 103, vacío. 104, 30. 105, 240.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "habitación",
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
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "240"
                  }
                ]
              ],
              "nombre": "habitaciones"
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
                    "value": "¿Qué habitaciones van a la lista de excepciones?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La tabla está en A1:B6 de una hoja. Escribe la fórmula en esa misma hoja, con los dos límites unidos por el signo + y el aviso Ninguna."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En la 102, ¿apuntas «cambiar a 20» en la columna decisión?"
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
    "ensena": "lista-de-excepciones",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tapar los errores con un 0. En vez de la fórmula con IF, alguien escribe en la columna diferencia "
          },
          {
            "type": "inlineCode",
            "value": "=IFERROR(B2-C2,0)"
          },
          {
            "type": "text",
            "value": ". La hoja Cruce queda muy limpia, pero la lista solo muestra el encargo 2."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: en los encargos 3 y 7, restar la palabra falta da un error, "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", y IFERROR (SI.ERROR) lo cambia por 0. Para la lista, 0 es «todo bien». Desaparecen justo las filas más graves. Si quieres quitar un error de la vista, pon una palabra, no un 0."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/control-de-errores-y-excepciones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el control del aeropuerto, todas las maletas pasan por una máquina. Solo algunas se apartan:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres maletas. En la azul la máquina no ve nada y va al avión. En la verde ve algo raro y va a la mesa. En la gris no ve nada y va al avión. Está resaltada la verde.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "maleta",
                  "resaltada": false
                },
                {
                  "nombre": "la máquina",
                  "resaltada": false
                },
                {
                  "nombre": "va a",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "azul"
                  },
                  {
                    "resaltada": false,
                    "valor": "nada"
                  },
                  {
                    "resaltada": false,
                    "valor": "el avión"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "verde"
                  },
                  {
                    "resaltada": true,
                    "valor": "algo raro"
                  },
                  {
                    "resaltada": true,
                    "valor": "la mesa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "gris"
                  },
                  {
                    "resaltada": false,
                    "valor": "nada"
                  },
                  {
                    "resaltada": false,
                    "valor": "el avión"
                  }
                ]
              ],
              "nombre": "maletas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la mesa una persona abre la maleta, mira y decide. La máquina no tira nada: solo aparta."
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
            "value": "A sacar en una lista aparte solo las filas que hay que revisar y a apuntar qué decides con cada una."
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
            "value": "El cruce de los encargos tiene siete filas y tres no cuadran. Con siete se ven de un vistazo. Con setecientas, no. Y si corriges según las vas viendo, mañana nadie sabrá qué cambiaste ni por qué."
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
            "value": "Que la lista tenga filas no es un fracaso. Es el control haciendo su trabajo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Guarda las listas viejas. Si cada mes sale el mismo problema, arregla lo que lo causa."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality-error-records",
    "requiere": [
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruzar-dos-listas",
      "analisis-de-datos/excel/matrices-dinamicas/filter",
      "analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones",
      "analisis-de-datos/excel/edicion-y-pegado/pegado-especial",
      "analisis-de-datos/excel/nulos-tipos-y-errores/iferror",
      "analisis-de-datos/excel/formulas-y-operadores/comparaciones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quedan los encargos 2 y 7. El 7 sube a la fila 3, y al lado tiene ahora «recordárselo a Rosa», que era del 3. En la fila 4 queda «preguntar de quién es», sin ningún encargo. Las notas ya no dicen la verdad."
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
                    "value": "La 102, la 103 y la 105."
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
                    "value": "=FILTER(A2:B6,(B2:B6<10)+(B2:B6>90),\"Ninguna\")"
                  },
                  {
                    "type": "text",
                    "value": ". La 103 entra sola: al comparar con "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<"
                  },
                  {
                    "type": "text",
                    "value": ", Excel toma la celda vacía como 0. COUNTIF, en cambio, se la salta. En la lista verás 0 en su precio."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No. Quizá falta un cero o quizá falta otra cifra. Apunta «preguntar en recepción»."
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
      "lista de excepciones",
      "listas de excepciones"
    ],
    "titulo": "Lista de excepciones"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra persona te pasa un reporte de los mismos dos meses que dice 1500. En tSales, los pedidos completados suman 1200; los pendientes, 300, y los cancelados, 600. ¿Cuál es la diferencia y de dónde puede salir? ¿Está mal su reporte?"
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
                "value": "Conciliar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (reconcile) es comparar la misma cifra en dos fuentes independientes y explicar cada parte de la diferencia. Independientes quiere decir que ninguna es copia de la otra. La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "conciliación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es ese trabajo y su resultado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se hace en este orden:"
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
                        "value": "Qué se cuenta:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " las dos cifras tienen que hablar de lo mismo. Ventas completadas con ventas completadas."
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
                        "value": "Cuándo:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " las dos tienen que ser de los mismos días."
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
                        "value": "Cuánto:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " se restan."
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
                        "value": "Por qué:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " se busca la causa de la diferencia."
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
            "value": "Termina cuando sabes de dónde sale toda la diferencia. Si es 0, los totales coinciden. Aun así, dos fallos pueden taparse uno a otro: eso lo verás más adelante, en este mismo grupo."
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
              "descripcion": "La hoja Targets. 2026-01-01, que es enero, target 600 y actual 500. 2026-02-01, que es febrero, target 650 y actual 700. Está resaltada la columna actual.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "month",
                      "resaltada": false
                    },
                    {
                      "nombre": "target",
                      "resaltada": false
                    },
                    {
                      "nombre": "actual",
                      "resaltada": true
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "2026-01-01"
                      },
                      {
                        "resaltada": false,
                        "valor": "600"
                      },
                      {
                        "resaltada": true,
                        "valor": "500"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2026-02-01"
                      },
                      {
                        "resaltada": false,
                        "valor": "650"
                      },
                      {
                        "resaltada": true,
                        "valor": "700"
                      }
                    ]
                  ],
                  "nombre": "Targets"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La hoja Targets es el reporte. La primera fila es enero y la segunda, febrero. En la columna actual están las ventas de cada mes, y tu jefa te confirma que son solo las completadas. La otra fuente es tSales, con los pedidos uno por uno. Todos son de esos dos meses."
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
                        "value": "En ventas.xlsx, abre Scratch y ve a A2541 con el cuadro de nombres."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula y pulsa Entrar. Después vuelve a seleccionar A2541."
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
              "code": "=SUM(Targets!C2:C3)-SUMIF(tSales[status],\"completed\",tSales[amount])",
              "exampleId": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion/1",
              "exampleTitle": "Conciliar reporte",
              "language": "excel",
              "probar": true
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
                        "children": [
                          {
                            "type": "text",
                            "value": "SUM"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " suma los dos meses del reporte: 500 + 700."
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
                            "value": "SUMIF"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (SUMAR.SI) busca completed (completado) en la columna status, el estado del pedido, y suma el importe de esos pedidos."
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
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion/1",
        "resultado": [
          {
            "datos": {
              "code": "0",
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
              "descripcion": "Excel en la hoja Scratch. A2541, seleccionada, muestra 0. La barra de fórmulas contiene =SUM(Targets!C2:C3)-SUMIF(tSales[status],\"completed\",tSales[amount]).",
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
                        "ref": "A2541",
                        "selected": true,
                        "tabla": null,
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2541",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2541
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2542",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2542",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2542
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2543",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2543",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2543
                  }
                ],
                "selection": "A2541",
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
                  "valor": "A2541"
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
                  "valor": "=SUM(Targets!C2:C3)-SUMIF(tSales[status],\"completed\",tSales[amount])"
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
                "value": "El reporte y los pedidos dan 1200. Las dos cifras coinciden y no queda ninguna diferencia que explicar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Conciliar reporte"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda apuntó 420 de ventas con tarjeta. El banco recibió 395 ese día. Al revisar los recibos descubren dos cosas:"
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
                    "value": "Una venta de 40 apuntada como tarjeta se pagó en efectivo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una venta de 15 con tarjeta no se apuntó."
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
                    "value": "¿Cuál es la diferencia entre la tienda y el banco?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Explican las dos cosas toda la diferencia?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué fuente hay que corregir y cuánto queda?"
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
    "ensena": "conciliacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Restar cifras que no cuentan lo mismo. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Targets!C2:C3)-SUM(tSales[amount])"
          },
          {
            "type": "text",
            "value": " da −900, y parece que falta mucho dinero en el reporte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: SUM no mira el estado. Los 900 son 600 de un pedido cancelado y 300 de uno pendiente. No se perdió nada. Antes de restar, haz que las dos partes cuenten lo mismo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ana y Leo viajan juntos y cada uno apunta lo que gastan entre los dos. Al volver comparan sus libretas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La libreta de Ana. Tren 60, hotel 150 y cena 30. La libreta de Leo. Tren 60, hotel 150 y cena 45. Está resaltada la cena de Leo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "gasto",
                  "resaltada": false
                },
                {
                  "nombre": "dinero",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "tren"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "hotel"
                  },
                  {
                    "resaltada": false,
                    "valor": "150"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cena"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "libreta de Ana"
            },
            {
              "columnas": [
                {
                  "nombre": "gasto",
                  "resaltada": false
                },
                {
                  "nombre": "dinero",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "tren"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "hotel"
                  },
                  {
                    "resaltada": false,
                    "valor": "150"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "cena"
                  },
                  {
                    "resaltada": true,
                    "valor": "45"
                  }
                ]
              ],
              "nombre": "libreta de Leo"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A Ana le salen 240 y a Leo, 255. Miran línea por línea: la cena. Leo apuntó 15 de propina y Ana no. Ya saben de dónde salen los 15, y Ana los añade."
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
            "value": "A comparar la misma cifra en dos fuentes y a explicar la diferencia."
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
            "value": "El reporte de tu jefa dice que en enero y febrero se vendieron 1200. Tu tabla de pedidos suma 2100. ¿Quién se equivoca? Quizá nadie: puede que no estén contando lo mismo."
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
            "value": "No cambies un número solo para que la resta dé 0. Cambia el que esté mal, cuando sepas por qué."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately",
    "requiere": [
      "analisis-de-datos/excel/agregaciones-condicionales/sumif",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La diferencia es 300, justo lo que suman los pendientes. Lo más probable es que haya contado completados y pendientes. Pregúntaselo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si es así, su suma está bien, pero cuenta otra cosa. Decidan juntos qué quieren contar."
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
                    "value": "420 − 395 = 25."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sí. La tienda contó 40 de más y 15 de menos: 40 − 15 = 25."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La de la tienda: 420 − 40 + 15 = 395. Ahora coincide con el banco."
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
      "conciliación",
      "conciliar"
    ],
    "titulo": "Conciliación"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruzar-dos-listas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que hoy te pagan los 20 del encargo 3. Los apuntas en la fila 8 de Banco y cambias las fórmulas para que los rangos de esa hoja lleguen hasta ahí. ¿Cuánto será la diferencia de los totales? ¿Queda más por resolver que antes, o menos?"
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
                "value": "Cruzar dos listas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es reunirlas en una tabla con una fila por cada clave que aparezca en cualquiera de las dos. Cada fila queda en uno de estos casos:"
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
                        "value": "Coincide:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " está en las dos con el mismo valor."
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
                        "value": "No coincide:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " está en las dos con valores distintos."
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
                        "value": "Falta en la segunda:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " solo está en la primera."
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
                        "value": "Falta en la primera:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " solo está en la segunda."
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
            "value": "Hace falta una clave que las dos listas compartan y que no se repita dentro de ninguna, como el número del encargo. Si sumas las diferencias de todas las filas, contando 0 donde falta, sale la diferencia de los totales."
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
                        "value": "Abre encargos.xlsx. Con el botón + (Nueva hoja) añade una hoja y llámala Banco. Escribe, empezando en A1, los pagos que entraron en la cuenta. Cada uno lleva el número del encargo."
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
              "descripcion": "La hoja Banco. Encargo 1, pagado 30. Encargo 2, 54. Encargo 4, 35. Encargo 5, 25. Encargo 6, 40. Encargo 7, 15.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "encargo",
                      "resaltada": false
                    },
                    {
                      "nombre": "pagado",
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
                        "valor": "54"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "35"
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
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "6"
                      },
                      {
                        "resaltada": false,
                        "valor": "40"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "7"
                      },
                      {
                        "resaltada": false,
                        "valor": "15"
                      }
                    ]
                  ],
                  "nombre": "Banco"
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
                        "value": "Añade otra hoja, llámala Cruce y escribe en la fila 1 encargo, lista, banco y diferencia."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A2 escribe esta fórmula y pulsa Entrar. Junta los números de las dos hojas (VSTACK, APILARV), quita los repetidos (UNIQUE, UNICOS) y los ordena (SORT, ORDENAR)."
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
              "code": "=SORT(UNIQUE(VSTACK(Encargos!A2:A7,Banco!A2:A7)))",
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
                        "value": "En B2, C2 y D2 escribe estas tres, una en cada celda. Pulsa Entrar después de cada una."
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
              "code": "=XLOOKUP(A2,Encargos!$A$2:$A$7,Encargos!$C$2:$C$7,\"falta\")\n=XLOOKUP(A2,Banco!$A$2:$A$7,Banco!$B$2:$B$7,\"falta\")\n=IF(OR(B2=\"falta\",C2=\"falta\"),\"falta\",B2-C2)",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las dos primeras buscan el encargo en cada hoja (XLOOKUP, BUSCARX) y escriben falta si no está. La tercera avisa si falta en alguna. Si no, resta."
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
                        "value": "Selecciona B2:D2 y arrastra el controlador de relleno hasta la fila 8."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A9 escribe total. En B9 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(B2:B8)"
                      },
                      {
                        "type": "text",
                        "value": ", en C9 "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(C2:C8)"
                      },
                      {
                        "type": "text",
                        "value": " y en D9 "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B9-C9"
                      },
                      {
                        "type": "text",
                        "value": ". SUM se salta la palabra falta. Pulsa Entrar y vuelve a seleccionar D9."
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
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruzar-dos-listas/1",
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
              "descripcion": "La hoja Cruce. Encargo 1, lista 30, banco 30, diferencia 0. Encargo 2, 45, 54, -9. Encargo 3, 20, falta, falta. Encargo 4, 35, 35, 0. Encargo 5, 25, 25, 0. Encargo 6, 40, 40, 0. Encargo 7, falta, 15, falta. Total, 195, 199, -4. D9 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Cruce",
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
                        "value": "encargo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "lista"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "banco"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "diferencia"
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
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "45"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "54"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "-9"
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
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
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
                        "value": "35"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "35"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "25"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "25"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "tabla": null,
                        "value": "7"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "falta"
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
                        "tabla": null,
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": "195"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C9",
                        "selected": false,
                        "tabla": null,
                        "value": "199"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D9",
                        "selected": true,
                        "tabla": null,
                        "value": "-4"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "D9",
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
                  "valor": "encargos.xlsx - Excel"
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
                  "valor": "D9"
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
                  "valor": "=B9-C9"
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
                  "activa": "Cruce",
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
                    "Clientes",
                    "Encargos",
                    "Banco",
                    "Cruce"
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
                "value": "La diferencia de 4 no era una propina. Eran tres problemas que se tapaban:"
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
                            "value": "Encargo 2:"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " en la libreta de tu tía también dice 45. El cliente pagó 54, 9 de más."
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
                            "value": "Encargo 3:"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " nadie ha pagado los 20."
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
                            "value": "Encargo 7:"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " entraron 15 de un encargo que no está en la lista."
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
                "value": "En la resta lista − banco, lo que el banco tiene de más cuenta en negativo y lo que le falta, en positivo: −9 + 20 − 15 = −4. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar los encargos con el banco"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una papelería compara lo que dice su libreta con lo que contó en el estante. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La libreta. Lápiz 40, goma 12 y regla 7. El estante. Goma 21, lápiz 40 y tijera 3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "artículo",
                  "resaltada": false
                },
                {
                  "nombre": "cuántos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lápiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "goma"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "regla"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "libreta"
            },
            {
              "columnas": [
                {
                  "nombre": "artículo",
                  "resaltada": false
                },
                {
                  "nombre": "cuántos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "goma"
                  },
                  {
                    "resaltada": false,
                    "valor": "21"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lápiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tijera"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "estante"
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
                    "value": "¿Cuántas filas tendrá el cruce? Escríbelo, con libreta − estante en la última columna."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cuál es la diferencia de los totales? ¿Cómo se explica fila por fila?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué fila parece un error al escribir el número?"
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
    "ensena": "cruzar-dos-listas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner en la columna A solo los encargos de tu lista, del 1 al 6. El cruce parece completo, pero el encargo 7 no aparece por ningún lado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: XLOOKUP solo busca lo que tú le pides, y nadie le pidió el 7. Se nota en el total: la columna banco suma 184, y en la hoja Banco hay 199. Empieza siempre por las claves de las dos listas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruzar-dos-listas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Invitas a tres personas a cenar y vienen tres. ¿Todo bien? Pones las dos listas en una sola:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro personas. Ana, con invitación, asistió. Luis, con invitación, no asistió. Eva, con invitación, asistió. Rui, sin invitación, asistió. Están resaltados Luis y Rui.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "invitación",
                  "resaltada": false
                },
                {
                  "nombre": "asistió",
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
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Rui"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "la cena"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Luis no vino y Rui vino sin invitación. Al contar solo cuántos eran, uno tapaba al otro."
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
            "value": "VSTACK está en Microsoft 365 y Excel 2024. Sin ella, escribe a mano en A2:A8 los números del 1 al 7."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si un mismo encargo sale dos veces en la columna A, sus números están guardados como texto en una de las dos hojas. En esa hoja, conviértelos con VALUE (VALOR) en una columna nueva y usa esa columna en las fórmulas."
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
            "value": "A poner dos listas lado a lado para ver en qué filas no coinciden."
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
            "value": "Los encargos de tu tía suman 195. En el banco entraron 199. Son 4 de diferencia, casi nada. ¿Alguien dejó propina? Para saberlo hay que mirar encargo por encargo."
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
            "value": "Una diferencia pequeña merece la misma revisión que una grande."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/c%C3%B3mo-comparar-datos-en-dos-columnas-para-buscar-duplicados-en-excel-fbeab47c-dd7a-4cf2-8aaf-50fc19d85dcc",
    "requiere": [
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial",
      "analisis-de-datos/excel/xlookup-y-xmatch/definicion",
      "analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra",
      "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack",
      "analisis-de-datos/excel/matrices-dinamicas/unique",
      "analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby",
      "analisis-de-datos/excel/funciones-logicas/or-y-not",
      "analisis-de-datos/excel/funciones-logicas/if",
      "analisis-de-datos/excel/referencias/absolutas",
      "analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "195 − 219 = −24. La diferencia crece y, sin embargo, queda menos por resolver: solo los encargos 2 y 7. El tamaño de la diferencia no dice cuántos problemas hay."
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
            "value": "Son cuatro filas, una por artículo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El cruce. Goma, 12, 21, −9. Lápiz, 40, 40, 0. Regla, 7, falta, falta. Tijera, falta, 3, falta.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "artículo",
                  "resaltada": false
                },
                {
                  "nombre": "libreta",
                  "resaltada": false
                },
                {
                  "nombre": "estante",
                  "resaltada": false
                },
                {
                  "nombre": "dif.",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "goma"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "21"
                  },
                  {
                    "resaltada": false,
                    "valor": "−9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lápiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "regla"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "falta"
                  },
                  {
                    "resaltada": false,
                    "valor": "falta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tijera"
                  },
                  {
                    "resaltada": false,
                    "valor": "falta"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "falta"
                  }
                ]
              ],
              "nombre": "cruce"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La libreta suma 59 y el estante, 64: la diferencia es −5. Sale de −9 por la goma, 7 por la regla y −3 por la tijera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La goma: 12 y 21 tienen las mismas cifras al revés. Cuéntalas otra vez para saber cuál es el bueno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "cruzar dos listas",
      "cruce de dos listas"
    ],
    "titulo": "Cruzar dos listas"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion": {
    "anticipa": [
      "conciliacion"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que en el pedido 102 alguien escribió 30 en amount en vez de 300. ¿Qué mostraría A2521? ¿Sabrías por ese número qué pedido está mal?"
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
                "value": "control de calidad"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (quality check) es una cuenta que haces solo para saber si tus datos están bien. Tiene tres partes:"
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
                        "value": "Una pregunta:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " ¿la suma de los importes es correcta?"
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
                        "value": "Lo que esperas:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " un número al que llegas por otro camino, o el que marca una regla."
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
                        "value": "Lo que hay:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " el número que sale de tus datos."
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
            "value": "Si los dos números coinciden, el control pasa. Si no, hay algo que buscar antes de usar los datos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las fichas que siguen hacen otras preguntas a los datos: qué es cada fila, si los códigos existen, si falta algo, si algún valor es imposible y si dos fuentes dicen lo mismo. La última reúne en una lista lo que haya fallado."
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
              "descripcion": "Las tres primeras filas de tSales. 2 por 100, amount 200. 1 por 300, amount 300. 2 por 300, amount 600.",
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
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      },
                      {
                        "resaltada": false,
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
                        "valor": "300"
                      },
                      {
                        "resaltada": false,
                        "valor": "600"
                      }
                    ]
                  ],
                  "nombre": "Sales, tabla tSales"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En tSales, la tabla de pedidos, amount es el importe de cada pedido. Hay otro camino para llegar a él: multiplicar las unidades (quantity) por el precio de cada una (unit_price)."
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
                        "value": "Abre ventas.xlsx en Scratch, la hoja de pruebas. Escribe A2521 en el cuadro de nombres y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula y pulsa Entrar. Después vuelve a seleccionar A2521."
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
              "code": "=SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price])",
              "exampleId": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion/1",
              "exampleTitle": "Comprobar total",
              "language": "excel",
              "probar": true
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
                        "children": [
                          {
                            "type": "text",
                            "value": "SUM"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (SUMA) suma los importes escritos: lo que hay."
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
                            "value": "SUMPRODUCT"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (SUMAPRODUCTO) multiplica cada cantidad por su precio y suma los resultados: lo que esperas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El signo menos resta los dos. Así solo tienes que mirar si queda 0."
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
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "0",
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
              "descripcion": "Excel en la hoja Scratch. A2521, seleccionada, muestra 0. La barra de fórmulas contiene =SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price]).",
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
                        "ref": "A2521",
                        "selected": true,
                        "tabla": null,
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2521",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2521
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2522",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2522",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2522
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2523",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2523",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2523
                  }
                ],
                "selection": "A2521",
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
                  "valor": "A2521"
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
                  "valor": "=SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price])"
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
                "value": "Los dos caminos llegan a 2100, y la resta da 0. El control pasa."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar total"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda abre la caja con 100 en efectivo. Durante el día cobra 340 en efectivo y paga 60 a un repartidor. Al cerrar, en la caja hay 370."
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
                    "value": "¿Cuánto esperas encontrar?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Pasa el control?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La dueña cuenta el dinero otra vez y vuelven a salir 370. ¿Ya está todo bien?"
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
    "ensena": "control-de-calidad",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparar un número consigo mismo. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(tSales[amount])-SUM(Sales!I2:I9)"
          },
          {
            "type": "text",
            "value": " da 0 siempre, también si el pedido 102 dice 30."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: tSales[amount] y Sales!I2:I9 son las mismas ocho celdas. Si una está mal, las dos sumas se equivocan igual. Lo que esperas tiene que salir de otros datos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber si tu control funciona, estropea un dato a propósito y mira si deja de dar 0. Enseguida pulsa Ctrl+Z (Deshacer)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Por la mañana suben 30 personas al autobús de una excursión. Antes de volver, la guía cuenta los asientos ocupados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos cuentas antes de arrancar. Personas, espera 30 y hay 29. Maletas, espera 12 y hay 12. Está resaltada la de personas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué cuenta",
                  "resaltada": false
                },
                {
                  "nombre": "espera",
                  "resaltada": false
                },
                {
                  "nombre": "hay",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "personas"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  },
                  {
                    "resaltada": true,
                    "valor": "29"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "maletas"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ]
              ],
              "nombre": "antes de arrancar"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El 30 viene de la lista de la mañana y el 29, de mirar los asientos. Como no coinciden, el autobús no arranca. La cuenta no dice quién falta. Solo dice que hay que buscar."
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
            "value": "Un 0 contesta a una sola pregunta. Si alguien olvidó anotar un pedido entero, falta en las dos sumas y este control pasa igual. Por eso se usan varios."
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
            "value": "A escribir una cuenta que te avisa cuando tus datos no están bien."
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
            "value": "Entregas un reporte con ventas de 2100. Alguien pregunta: «¿Seguro?». Excel no mostró ningún error, pero eso solo dice que pudo hacer la suma. Si alguien escribió 20 en vez de 200, sumó 20."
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
            "value": "Decide qué número esperas antes de mirar el que hay. Al revés, casi cualquiera parece bueno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/sum",
      "analisis-de-datos/excel/agregaciones-condicionales/sumproduct",
      "analisis-de-datos/excel/tablas-de-excel/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mostraría −270. Los importes sumarían 1830 y las multiplicaciones seguirían dando 2100."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No sabrías cuál es. El control dice que a los importes les faltan 270, y para encontrar el pedido hay que mirar fila por fila."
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
                    "value": "100 + 340 − 60 = 380."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No pasa: 370 − 380 = −10. Faltan 10."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No. Contar dos veces el mismo dinero solo comprueba que los contó bien. Siguen faltando 10, y hay que buscar un pago sin anotar o un cambio mal dado."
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
      "control de calidad",
      "controles de calidad"
    ],
    "titulo": "Control de calidad y conciliación"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que Hugo se muda y borras su fila de Clientes. ¿Qué mostrarían D5 y B9 en Encargos? ¿Qué convendría mirar antes de borrar a un cliente?"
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
            "value": "Recuerda: la clave externa de una tabla guarda la clave principal de otra. Hay "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "integridad referencial"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (referential integrity) cuando todos los valores de la clave externa existen en la otra tabla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una fila que apunta a algo que no existe es una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "fila huérfana"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (orphan record)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La regla va en una sola dirección. Cada encargo necesita un cliente que exista. Un cliente sin encargos no rompe nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una hoja, Excel no vigila esto por ti: puedes escribir cualquier código. El control lo pones tú."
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
                        "value": "Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Clientes y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Guárdalo con el nombre encargos (Archivo > Guardar como; en inglés, File > Save As). Con el botón para buscar una carpeta (Examinar, Browse), elige la de tus documentos (Documentos, Documents), y pulsa el botón para guardar (Guardar, Save). Usarás encargos.xlsx en otras fichas de este grupo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la hoja Clientes, escribe la primera tabla, con sus títulos, empezando en A1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Añade una hoja con el botón + (Nueva hoja), a la derecha de las pestañas, y llámala Encargos. Escribe la segunda tabla, también desde A1. Escríbela tal cual, aunque algo te parezca raro."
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
              "descripcion": "La hoja Clientes. 11 Rosa, 12 Iván, 13 Nora y 14 Hugo. La hoja Encargos, con encargo, cliente e importe. 1, 11, 30. 2, 12, 45. 3, 11, 20. 4, 15, 35. 5, 13, 250. 6, 12, 40.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "cliente",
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
                        "valor": "11"
                      },
                      {
                        "resaltada": false,
                        "valor": "Rosa"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "12"
                      },
                      {
                        "resaltada": false,
                        "valor": "Iván"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "13"
                      },
                      {
                        "resaltada": false,
                        "valor": "Nora"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "14"
                      },
                      {
                        "resaltada": false,
                        "valor": "Hugo"
                      }
                    ]
                  ],
                  "nombre": "Clientes"
                },
                {
                  "columnas": [
                    {
                      "nombre": "encargo",
                      "resaltada": false
                    },
                    {
                      "nombre": "cliente",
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
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "11"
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
                        "valor": "12"
                      },
                      {
                        "resaltada": false,
                        "valor": "45"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "11"
                      },
                      {
                        "resaltada": false,
                        "valor": "20"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "15"
                      },
                      {
                        "resaltada": false,
                        "valor": "35"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "13"
                      },
                      {
                        "resaltada": false,
                        "valor": "250"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "6"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      },
                      {
                        "resaltada": false,
                        "valor": "40"
                      }
                    ]
                  ],
                  "nombre": "Encargos"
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
                        "value": "En D1 de Encargos escribe ¿está? y en D2, esta fórmula. Pulsa Entrar."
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
              "code": "=COUNTIF(Clientes!$A$2:$A$5,B2)",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "COUNTIF (CONTAR.SI) cuenta cuántas veces está el cliente de B2 en la lista de la hoja Clientes. 1 quiere decir que existe y 0, que no. Los signos "
              },
              {
                "type": "inlineCode",
                "value": "$"
              },
              {
                "type": "text",
                "value": " fijan la lista, y así todas las filas miran las mismas cuatro celdas."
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
                        "value": "Selecciona D2 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta D7."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A9 escribe huérfanas y en B9, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=COUNTIF(D2:D7,0)"
                      },
                      {
                        "type": "text",
                        "value": ". Cuenta los ceros de la columna. Pulsa Entrar y vuelve a seleccionar B9."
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
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial/1",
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
              "descripcion": "La hoja Encargos del libro encargos.xlsx. En la columna ¿está? hay un 1 en los encargos 1, 2, 3, 5 y 6, y un 0 en el encargo 4, que es del cliente 15. En la fila 9 dice huérfanas y 1. B9 está seleccionada y su fórmula es =COUNTIF(D2:D7,0).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Clientes",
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
                        "value": "encargo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cliente"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "¿está?"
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
                        "value": "11"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "45"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "11"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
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
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "35"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "13"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "250"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "tabla": null,
                        "value": "huérfanas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C9",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D9",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "B9",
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
                  "valor": "encargos.xlsx - Excel"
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
                  "valor": "B9"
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
                  "valor": "=COUNTIF(D2:D7,0)"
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
                  "activa": "Clientes",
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
                    "Clientes",
                    "Encargos"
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
                "value": "Hay una fila huérfana, la del encargo 4: el cliente 15 no existe. La hoja no sabe cuál es el correcto. Buscas en la libreta de tu tía y dice 14, Hugo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Corrígelo: en B5 escribe 14 y pulsa Entrar. D5 pasa a 1 y B9, a 0. Guarda el libro (Archivo > Guardar)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar clientes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un centro de barrio tiene estas dos tablas. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los talleres. T1 barro, T2 vidrio y T3 papel. Los inscritos. Lía en T1, Omar en T3, Sara en T4 y Teo en T1.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "taller",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "T1"
                  },
                  {
                    "resaltada": false,
                    "valor": "barro"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "T2"
                  },
                  {
                    "resaltada": false,
                    "valor": "vidrio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "T3"
                  },
                  {
                    "resaltada": false,
                    "valor": "papel"
                  }
                ]
              ],
              "nombre": "Talleres"
            },
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "código",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Lía"
                  },
                  {
                    "resaltada": false,
                    "valor": "T1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Omar"
                  },
                  {
                    "resaltada": false,
                    "valor": "T3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  },
                  {
                    "resaltada": false,
                    "valor": "T4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Teo"
                  },
                  {
                    "resaltada": false,
                    "valor": "T1"
                  }
                ]
              ],
              "nombre": "Inscritos"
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
                    "value": "¿Qué fila es huérfana?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El centro va a quitar un taller de la tabla. ¿Qué filas nuevas quedarían huérfanas si quita T1? ¿Y si quita T2?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las dos tablas están en hojas con su nombre y empiezan en A1. ¿Qué fórmula escribes en C2 de Inscritos, si después la vas a arrastrar?"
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
    "ensena": "integridad-referencial",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la lista sin los signos "
          },
          {
            "type": "inlineCode",
            "value": "$"
          },
          {
            "type": "text",
            "value": " y arrastrar: "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTIF(Clientes!A2:A5,B2)"
          },
          {
            "type": "text",
            "value": ". Con el encargo 4 ya corregido, los encargos 3, 5 y 6 muestran 0, y los tres clientes existen."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: al bajar una fila, la lista también baja. En la fila del encargo 3 ya es A4:A7, que empieza en Nora y deja fuera a Rosa. Fija la lista con "
          },
          {
            "type": "inlineCode",
            "value": "$"
          },
          {
            "type": "text",
            "value": " y vuelve a arrastrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el guardarropa de un teatro cuelgan tu abrigo en una percha con número y te dan un papel con el mismo número."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los papeles. Eva tiene el 7, Leo el 8 y Ana el 9. Las perchas ocupadas. En la 7, un abrigo rojo. En la 9, uno gris. En la 10, uno negro. Está resaltado el papel de Leo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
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
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ]
              ],
              "nombre": "papeles"
            },
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "abrigo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "rojo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "gris"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "negro"
                  }
                ]
              ],
              "nombre": "perchas ocupadas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El papel de Leo lleva a una percha que no está en la lista. Ese es el problema. El abrigo de la percha 10 será de otra persona, y no estorba a nadie."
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
            "value": "A encontrar las filas que usan un código que no existe en la otra tabla."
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
            "value": "Tu tía hornea pasteles por encargo. Apunta cada encargo con el código del cliente, y los nombres están en otra hoja. Vas a entregar un pastel y el código no está en esa hoja. ¿De quién es?"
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
            "value": "Una fila huérfana puede quedarse fuera de un reporte sin que nadie lo note."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando encuentres uno, busca el papel o a la persona que lo escribió. No elijas tú el que más se parece."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/access/guide-to-table-relationships",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa",
      "analisis-de-datos/excel/agregaciones-condicionales/countif",
      "analisis-de-datos/excel/referencias/absolutas",
      "analisis-de-datos/excel/referencias/entre-hojas-y-libros",
      "analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "D5 mostraría 0 y B9, 1. El encargo 4 sigue diciendo 14, pero ya no hay ningún cliente 14."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de borrarlo hay que mirar si algún encargo usa su código. Si lo usa, es mejor no borrarlo."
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
                    "value": "La de Sara: T4 no está en la tabla Talleres."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Con T1, las de Lía y Teo. Con T2, ninguna: nadie se inscribió en vidrio."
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
                    "value": "=COUNTIF(Talleres!$A$2:$A$4,B2)"
                  },
                  {
                    "type": "text",
                    "value": ". En la fila de Sara dará 0."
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
      "integridad referencial",
      "fila huérfana",
      "filas huérfanas"
    ],
    "titulo": "Integridad referencial"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/unicidad-y-granularidad": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería guarda esta tabla. ¿Qué da la resta con la columna pedido? ¿Hay un error? Di la frase de esta tabla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres filas. Pedido 501, pan. Pedido 501, queso. Pedido 502, pan.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pedido",
                  "resaltada": false
                },
                {
                  "nombre": "producto",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "501"
                  },
                  {
                    "resaltada": false,
                    "valor": "pan"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "501"
                  },
                  {
                    "resaltada": false,
                    "valor": "queso"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "502"
                  },
                  {
                    "resaltada": false,
                    "valor": "pan"
                  }
                ]
              ],
              "nombre": "pedidos de la panadería"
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
                "value": "granularidad"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (grain) de una tabla es lo que representa cada una de sus filas. Se dice con una frase: «hay una fila por…». En la boda, hay una fila por familia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La frase se comprueba con la columna que nombra lo que hay en cada fila. En la boda es la columna familia. Si de verdad hay una fila por familia, ninguna se repite, y hay tantas familias distintas como filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "filas − valores distintos = 0"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si la resta no da 0, esa frase no es la de esta tabla, o hay filas repetidas por error. Si da 0, los datos no contradicen la frase. Quien sabe si es la buena eres tú, porque sabes qué se anota en cada fila."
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
              "descripcion": "Las tres primeras filas de tSales. Pedido 101, cliente C1, 200. Pedido 102, cliente C2, 300. Pedido 103, cliente C1, 600. Están resaltados los dos pedidos de C1.",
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
                        "valor": "C1"
                      },
                      {
                        "resaltada": true,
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
                        "valor": "C2"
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
                        "resaltada": true,
                        "valor": "C1"
                      },
                      {
                        "resaltada": true,
                        "valor": "600"
                      }
                    ]
                  ],
                  "nombre": "Sales, tabla tSales"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En tSales, order_id es el número del pedido y customer_id, el código del cliente. ¿Hay una fila por pedido o una fila por cliente? Se prueban las dos frases."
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
                        "value": "En ventas.xlsx, abre Scratch y ve a A2525 con el cuadro de nombres."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe la primera fórmula en A2525 y la segunda en A2526. Pulsa Entrar después de cada una y vuelve a seleccionar A2526."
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
              "code": "=ROWS(tSales[order_id])-ROWS(UNIQUE(tSales[order_id]))\n=ROWS(tSales[customer_id])-ROWS(UNIQUE(tSales[customer_id]))",
              "exampleId": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/unicidad-y-granularidad/1",
              "exampleTitle": "Comprobar pedidos únicos",
              "language": "excel",
              "probar": true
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
                        "children": [
                          {
                            "type": "text",
                            "value": "ROWS"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (FILAS) cuenta las filas de la columna."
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
                            "value": "UNIQUE"
                          }
                        ],
                        "type": "strong"
                      },
                      {
                        "type": "text",
                        "value": " (UNICOS) deja cada valor una sola vez, y el segundo ROWS cuenta los que quedan."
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
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/unicidad-y-granularidad/1",
        "resultado": [
          {
            "datos": {
              "code": "0\n4",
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
              "descripcion": "Excel en la hoja Scratch. A2525 muestra 0 y A2526, seleccionada, muestra 4. La barra de fórmulas contiene =ROWS(tSales[customer_id])-ROWS(UNIQUE(tSales[customer_id])).",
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
                        "ref": "A2525",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2525",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2525
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2526",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2526",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2526
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2527",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2527",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2527
                  }
                ],
                "selection": "A2526",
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
                  "valor": "A2526"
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
                  "valor": "=ROWS(tSales[customer_id])-ROWS(UNIQUE(tSales[customer_id]))"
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
                "value": "Con order_id da 0, y sabes que en cada fila se anota un pedido: la frase «hay una fila por pedido» vale. Con customer_id sobran 4 filas, porque son 8 y solo hay 4 clientes distintos. Al contar filas de tSales cuentas pedidos, no clientes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar pedidos únicos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio anota las entradas de esta semana. Cada socio paga una cuota de 35 al mes. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco entradas. Lunes, Ana, 35. Lunes, Luis, 35. Martes, Ana, 35. Jueves, Ana, 35. Jueves, Eva, 35.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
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
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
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
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jueves"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jueves"
                  },
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ]
              ],
              "nombre": "entradas"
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
                    "value": "Termina la frase: «hay una fila por…»."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué da filas − socios distintos? ¿Es un fallo?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La columna cuota suma 175. ¿Cuánto pagan al mes estos socios?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Nadie entra dos veces el mismo día. ¿Qué dos columnas juntas no deberían repetirse?"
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
    "ensena": "granularidad",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar un número que pertenece a algo más grande que la fila. A la panadería le añaden el total del pedido:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las mismas tres filas con el total de su pedido. 501, pan, 30. 501, queso, 30. 502, pan, 12. Están resaltadas las dos filas del pedido 501.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pedido",
                  "resaltada": false
                },
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "total",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "501"
                  },
                  {
                    "resaltada": true,
                    "valor": "pan"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "501"
                  },
                  {
                    "resaltada": true,
                    "valor": "queso"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "502"
                  },
                  {
                    "resaltada": false,
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ]
              ],
              "nombre": "pedidos de la panadería"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La suma de total da 72, pero la panadería cobró 42. El pedido 501 costó 30 una sola vez, y como tiene dos filas, sus 30 se sumaron dos veces."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Guarda el total en otra tabla que tenga una fila por pedido, y súmalo allí."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/unicidad-y-granularidad",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una boda hay esta lista de invitaciones:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres invitaciones. Familia Soto, 4 sillas. Familia Ruiz, 2 sillas. Familia Vega, 3 sillas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "familia",
                  "resaltada": false
                },
                {
                  "nombre": "sillas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Soto"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ruiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Vega"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "invitaciones"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuántos son? La lista tiene 3 filas, pero harán falta 9 sillas. Cada fila es una familia, no una persona."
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
            "value": "UNIQUE está en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores, cuenta cuántas veces sale cada valor con una columna de COUNTIF, igual que cuando buscaste filas duplicadas. Si todas dan 1, ningún valor se repite."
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
            "value": "A decir qué representa cada fila de una tabla y a comprobarlo con una fórmula."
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
            "value": "Te piden cuántos clientes compraron. La tabla de pedidos tiene 8 filas y contestas 8. Pero hay clientes que compraron varias veces, y los contaste cada vez."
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
            "value": "Si no sabes terminar la frase «hay una fila por…», todavía no sumes ni cuentes nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un código repetido puede ser normal o ser un fallo. Lo decide esa frase."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-fact-tables",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa",
      "analisis-de-datos/excel/matrices-dinamicas/unique",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 1: son 3 filas y 2 pedidos distintos. No es un error. En el pedido 501 compraron dos cosas, y hay una fila por cada producto de cada pedido. Lo que no debería repetirse es la pareja: el mismo pedido con el mismo producto."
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
                    "value": "Por cada entrada de un socio."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "5 − 3 = 2. No es un fallo: Ana vino tres días."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "3 socios × 35 = 105. La cuota es del socio y del mes, no de cada entrada."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "día y socio."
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
      "granularidad"
    ],
    "titulo": "Granularidad"
  },
  "analisis-de-datos/excel/control-de-calidad-y-conciliacion/valores-validos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que tu tía empieza a hacer pasteles de boda, que cuestan hasta 300. Subes el límite de 80 a 300. Con ese límite, ¿qué habría mostrado B10 cuando el 250 seguía en la hoja? ¿Qué harías para que el control siga ayudando?"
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
                "value": "valor válido"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (valid value) cumple una regla que escribiste antes de mirar los datos. La regla suele ser de uno de estos dos tipos:"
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
                        "value": "Límites:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " el menor y el mayor que aceptas. Un pastel cuesta entre 10 y 80."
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
                        "value": "Lista:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " los únicos valores que aceptas. Una talla es S, M o L."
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
            "value": "La regla sale de lo que sabes del trabajo, como una lista de precios. No sale de los datos: si alguno está mal, la regla también lo estaría."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La validación de datos usa reglas así para frenar a quien escribe. Este control revisa lo que ya está en la hoja, también lo que llegó pegado de otro sitio."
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
                        "value": "Abre encargos.xlsx (Archivo > Abrir; en inglés, File > Open) y ve a la hoja Encargos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A10 escribe fuera y en B10, la fórmula de abajo. Pulsa Entrar y vuelve a seleccionar B10."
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
              "code": "=COUNTIF(C2:C7,\"<10\")+COUNTIF(C2:C7,\">80\")",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La primera parte cuenta los importes menores que 10 y la segunda, los mayores que 80. Las condiciones van entre comillas. Los que valen 10 u 80 justos no se cuentan: son válidos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/valores-validos/1",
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
              "descripcion": "La hoja Encargos con seis encargos. Los importes son 30, 45, 20, 35, 250 y 40. Todos los clientes existen. En la fila 9 dice huérfanas y 0. En la fila 10 dice fuera y 1. B10 está seleccionada y su fórmula suma dos COUNTIF, uno para menos de 10 y otro para más de 80.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Clientes",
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
                        "value": "encargo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cliente"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "¿está?"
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
                        "value": "11"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "45"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "11"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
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
                        "value": "14"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "35"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "13"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "250"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "tabla": null,
                        "value": "huérfanas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C9",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D9",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "ref": "A10",
                        "selected": false,
                        "tabla": null,
                        "value": "fuera"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B10",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 10
                  }
                ],
                "selection": "B10",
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
                  "valor": "encargos.xlsx - Excel"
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
                  "valor": "B10"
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
                  "valor": "=COUNTIF(C2:C7,\"<10\")+COUNTIF(C2:C7,\">80\")"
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
                  "activa": "Clientes",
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
                    "Clientes",
                    "Encargos"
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
                "value": "Hay un importe fuera de los límites. En la columna solo uno pasa de 80, el 250 del encargo 5. En la libreta de tu tía dice 25: alguien escribió un cero de más."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Corrígelo: en C6 escribe 25 y pulsa Entrar. B10 pasa a 0. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar un importe imposible"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un campamento admite niños de 6 a 12 años y tiene camisetas S, M y L. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Seis niños con su edad y su talla. Abel, 8, S. Bea, 11, m minúscula. Ciro, 0, XL. Dina, 9, L. Emma, 88, M. Fito, 7, S.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "edad",
                  "resaltada": false
                },
                {
                  "nombre": "talla",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Abel"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "S"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Bea"
                  },
                  {
                    "resaltada": false,
                    "valor": "11"
                  },
                  {
                    "resaltada": false,
                    "valor": "m"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ciro"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "XL"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Dina"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "L"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Emma"
                  },
                  {
                    "resaltada": false,
                    "valor": "88"
                  },
                  {
                    "resaltada": false,
                    "valor": "M"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Fito"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "S"
                  }
                ]
              ],
              "nombre": "campamento"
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
                    "value": "¿Qué edades no son válidas?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las edades están en B2:B7. ¿Qué fórmula las cuenta?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué talla no es válida? Para COUNTIF, m y M son iguales."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Puedes cambiar el 88 por 8 sin preguntar?"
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
    "ensena": "valores-validos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que un 0 en este control quiere decir que los importes están completos. Imagina, sin tocar la hoja, que alguien borra C3 por error: B10 seguiría en 0."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: para COUNTIF, una celda vacía no es menor que 10 ni mayor que 80. No la cuenta. Que falte un dato es otra pregunta, la de la completitud, y necesita su propio control: "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTBLANK(C2:C7)"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/control-de-calidad-y-conciliacion/valores-validos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una clínica anotan la temperatura de tres personas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres temperaturas. Ana, 36.6. Luis, 367. Eva, 36.9. Está resaltada la de Luis.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "grados",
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
                    "valor": "36.6"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "367"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "36.9"
                  }
                ]
              ],
              "nombre": "temperaturas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Nadie está a 367 grados. No hace falta ver a Luis para saber que ese número está mal. Basta con saber entre qué números puede estar la temperatura de una persona. Quizá falta un punto, pero eso hay que preguntarlo."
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
            "value": "Un valor atípico y uno que no es válido no son lo mismo. Un pastel de 78 es raro al lado de los demás, pero cumple la regla. El de 250 la rompe."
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
            "value": "A encontrar los datos que están escritos pero no pueden ser ciertos."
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
            "value": "Tu tía cobra entre 10 y 80 por cada pastel. En la hoja de encargos hay uno de 250. La celda está llena y es un número, así que Excel lo suma sin protestar. El total sale mal y nadie lo ve."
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
            "value": "Un valor válido todavía puede estar equivocado. Si alguien escribe 52 en vez de 25, este control no se entera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe la regla al lado del control, con sus dos límites. Quien llegue después sabrá qué se aceptó."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality-rules",
    "requiere": [
      "analisis-de-datos/excel/agregaciones-condicionales/countif",
      "analisis-de-datos/excel/formulas-y-operadores/comparaciones",
      "analisis-de-datos/excel/validacion-de-datos/definicion",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial",
      "analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Habría dado 0: 250 está entre 10 y 300. Cuanto más anchos son los límites, menos errores encuentra el control."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una salida es añadir una columna con el tipo de pastel y poner límites distintos para cada tipo."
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
                    "value": "El 0 de Ciro y el 88 de Emma."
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
                    "value": "=COUNTIF(B2:B7,\"<6\")+COUNTIF(B2:B7,\">12\")"
                  },
                  {
                    "type": "text",
                    "value": ", que da 2."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "XL. La m de Bea vale, aunque convenga escribirla como las demás."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No. Es probable que alguien pulsara dos veces la tecla, pero también podría ser otro número. Pregunta a la familia."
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
      "valor válido",
      "valores válidos"
    ],
    "titulo": "Valores válidos"
  }
};
