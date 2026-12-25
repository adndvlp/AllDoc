// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar el libro, que a las 9:00 Ana escribe 90 en C4. A las 9:01, Leo escribe 88 en la misma celda. ¿Qué verán los dos? ¿Cómo habrían evitado perder un dato?"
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
                "value": "coautoría"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (co-authoring) es editar varias personas el mismo libro a la vez. Excel junta los cambios de todas y se los muestra a las demás en unos segundos. El libro tiene que estar en la nube, compartido con Puede editar y sin contraseña de apertura."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La hace posible el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Autoguardado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (AutoSave), un interruptor que está arriba a la izquierda de la ventana. En un libro de la nube viene encendido y guarda cada pocos segundos, sin que pulses nada. En un libro de tu computadora está apagado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando dos personas cambian la misma celda, por lo general queda el último cambio que se guardó."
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
                "value": "Puedes hacerlo tú solo, con el mismo libro abierto en dos sitios: Excel y el navegador. Uno será Ana y el otro, Leo. Si no tienes cuenta de Microsoft, sigue los pasos con la figura y contesta las preguntas."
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
                        "value": "En Excel, abre viaje-compartido.xlsx (Archivo > Abrir > OneDrive - Personal) y comprueba que Autoguardado está encendido. Si no encuentras el interruptor, tu Excel no sabe hacer coautoría: abre el libro en dos pestañas del navegador y haz ahí los dos papeles."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el navegador, escribe onedrive.com, inicia sesión con la misma cuenta y haz clic en viaje-compartido. Se abre en Excel para la web (Excel for the web), que es Excel dentro del navegador."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el navegador, haz de Leo: en C3 escribe 63 y pulsa Entrar. Vuelve a seleccionar C3."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Excel, haz de Ana. En la cabaña faltaba una propina de 6: en C2 escribe 186 y pulsa Entrar. Selecciona C5."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial/1",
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
              "descripcion": "viaje-compartido.xlsx en la pantalla de Ana. La cabaña es 186, la gasolina 63 y la comida 84. El total es 333 y a cada uno le tocan 111. C5 está seleccionada. Leo tiene seleccionada C3, que lleva un borde y una etiqueta con su nombre.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "personas": {
                  "Leo": "C3"
                },
                "pestana": "Gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "186"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "persona": "Leo",
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "63"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "333"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "111"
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
                  "valor": "viaje-compartido.xlsx - Excel"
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
                  "valor": "=SUM(C2:C4)"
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
                  "activa": "Gastos",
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
                    "Gastos",
                    "Personas"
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
                "value": "Es la pantalla de Ana. Tiene su cambio y el de Leo, y nadie tuvo que guardar nada. El total los suma: 186 + 63 + 84 = 333. La etiqueta señala la celda que Leo tiene seleccionada. Si lo hiciste solo, dirá tu nombre o no saldrá."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el libro en los dos sitios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Corregir entre dos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Rosa e Iván cuentan a la vez las cajas de una bodega y anotan en el mismo libro. Cada fila es un cambio, en orden:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco cambios en orden. A las 10:00 Rosa escribe 10 en B2. A las 10:01 Iván escribe 4 en B3. A las 10:02 Iván escribe 12 en B2. A las 10:03 Rosa escribe 7 en B4. A las 10:05 Iván escribe 8 en B4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "hora",
                  "resaltada": false
                },
                {
                  "nombre": "quién",
                  "resaltada": false
                },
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
                    "valor": "10:00"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10:01"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10:02"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10:03"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10:05"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "cambios de hoy"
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
                    "value": "¿Qué queda en B2, B3 y B4, y cuánto suman?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué cambios de Rosa se perdieron?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Mañana contarán otra vez. ¿Cómo repartes el trabajo para que no se pierda ninguno?"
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
    "ensena": "coautoria",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar el libro abierto en un Excel viejo. Leo lo abre en una computadora con Excel 2016. Cuando Ana quiere entrar, Excel le dice que el archivo está bloqueado y solo la deja leer."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las versiones viejas no saben hacer coautoría. Abren el libro para una sola persona, y las demás no pueden escribir hasta que lo cierre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Que Leo cierre el libro y lo abra en el navegador, con Excel para la web, que siempre está al día."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos personas escriben en el mismo pizarrón. Si cada una usa su parte, quedan las dos cosas. Si escriben en el mismo lugar, se lee lo último, porque para escribirlo hubo que borrar lo de antes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la parte izquierda Ana escribe 8 y queda 8. En la derecha Leo escribe 5 y queda 5. En el centro, resaltado, Ana escribe 3 y Leo, después, 7: queda 7.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
                  "resaltada": false
                },
                {
                  "nombre": "Ana",
                  "resaltada": false
                },
                {
                  "nombre": "Leo",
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
                    "valor": "izquierda"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "nada"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "derecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "nada"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "centro"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "7"
                  },
                  {
                    "resaltada": true,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "el pizarrón"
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
            "value": "A trabajar en un libro al mismo tiempo que otra persona, y a saber qué queda si las dos cambian la misma celda."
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
            "value": "Leo y Ana tienen permiso para editar viaje-compartido.xlsx. Esta noche van a corregirlo los dos, cada uno en su casa. Ana teme que, al guardar, uno borre lo que escribió el otro."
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
            "value": "Excel junta lo que escriben en celdas distintas; en la misma celda, uno de los dos datos se pierde."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/compartir-un-libro"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los dos verán 88, el último cambio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con un acuerdo antes de empezar. Por ejemplo: Leo cambia solo C3, y Ana, C2 y C4."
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
                    "value": "B2 tiene 12, B3 tiene 4 y B4 tiene 8. Suman 24."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Los dos: el 10 de B2 y el 7 de B4. Iván escribió después en las mismas celdas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cada quien cuenta unas cajas distintas y escribe solo en sus filas. O los dos cuentan todo, cada uno en su propia columna, y así pueden comparar."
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
      "coautoría",
      "Autoguardado"
    ],
    "titulo": "Coautoría"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/comentarios": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Leo publica este comentario en C3 de viaje.xlsx: «Eran 63, no 60». ¿Cuánto vale ahora el total? ¿Qué falta por hacer?"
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
            "value": "Un comentario es un mensaje pegado a una celda. Lleva el nombre de quien lo escribe y admite respuestas. No cambia el valor ni las fórmulas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se crea con "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Nuevo comentario"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (New Comment). Cuando la duda queda aclarada, "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Resolver subproceso"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Resolve thread) cierra la conversación sin borrarla. Excel llama subproceso (thread) a un comentario con sus respuestas."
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
                "value": "Vas a practicar solo, en el libro de tu computadora, y no hace falta una cuenta. En un libro compartido se hace igual, y contestan las personas que puedan editarlo."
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
                        "value": "Abre viaje.xlsx. En la hoja Gastos, haz clic derecho en C4 y elige Nuevo comentario."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe «¿Incluye el desayuno del domingo?». Pulsa el botón de publicar (Publicar, Post), que tiene la figura de un avión de papel. También sirve Ctrl+Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz de Eva: en la misma tarjeta, en el cuadro de respuesta (Responder, Reply), escribe «Sí, costó 18» y publícalo. Si no encuentras ese cuadro, tu Excel es una versión vieja y solo tiene notas: sigue el ejemplo con las figuras."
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
                "id": "excel-comentario",
                "nombre": "Excel · comentario",
                "plantilla": "\"celda\" \"menu\" \"hilo\" \"respuesta\""
              },
              "descripcion": "La tarjeta de un comentario de la celda C4. La conversación, resaltada, tiene dos mensajes. Ana pregunta: ¿Incluye el desayuno del domingo? Eva contesta: Sí, costó 18. Debajo está el cuadro para responder.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la tarjeta",
                  "elegido": null,
                  "en": "Cell",
                  "es": "Celda",
                  "id": "celda",
                  "prefijo": "Celda",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C4"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la derecha, en los tres puntos (…)",
                  "elegido": null,
                  "en": "More thread actions",
                  "es": "Más acciones",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "hilo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la tarjeta",
                  "elegido": null,
                  "en": "Conversation",
                  "es": "Conversación",
                  "id": "conversacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Ana: ¿Incluye el desayuno del domingo?",
                    "Eva: Sí, costó 18"
                  ]
                },
                {
                  "activa": null,
                  "area": "respuesta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la tarjeta",
                  "elegido": null,
                  "en": "Reply box",
                  "es": "Cuadro de respuesta",
                  "id": "respuesta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Responder"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En tu pantalla, los dos mensajes llevarán el mismo nombre, porque los escribiste tú."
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
                        "value": "Selecciona C5."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/comentarios/1",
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
              "descripcion": "La hoja Gastos. La comida sigue en 84, el total en 324 y cada uno en 108. C4 lleva en la esquina superior derecha la marca de un comentario. C5 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "comentarios": [
                  "C4"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "comentario": true,
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "324"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "108"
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
                  "valor": "viaje.xlsx - Excel"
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
                  "valor": "=SUM(C2:C4)"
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
                  "activa": "Gastos",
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
                    "Gastos",
                    "Personas"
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
                "value": "El 84 no cambió, y el total tampoco. La marca de la esquina de C4 avisa de que hay un comentario; al pasar el puntero del ratón por encima, se abre la tarjeta."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La duda ya está aclarada. Pasa el puntero por C4, pulsa los tres puntos de la tarjeta (Más acciones, More thread actions) y elige Resolver subproceso. La tarjeta queda en gris, y nadie puede responder mientras esté cerrada. Si vuelve la duda, en la misma tarjeta se abre otra vez. En el menú de los tres puntos también está la opción de eliminarla. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Una pregunta sobre la comida"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el presupuesto de una fiesta hay tres comentarios:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres comentarios. En B2 el último mensaje es: Listo, ya lo cambié a 90. En B3: ¿Son 20 o 25 sillas? En B4: asdf.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "último mensaje",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Listo, ya lo cambié a 90"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "¿Son 20 o 25 sillas?"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "asdf"
                  }
                ]
              ],
              "nombre": "los comentarios"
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
                    "value": "¿Qué harías con cada uno: contestar, resolver o eliminar?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Antes de cerrar el de B2, ¿qué conviene mirar?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Imagina que lo de B3 fuera una nota y no un comentario. ¿Qué no podrías hacer?"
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
    "ensena": "comentario-de-celda",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Nueva nota"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (New Note), que está al lado en el mismo menú. Escribes tu pregunta, Eva quiere contestar y no encuentra dónde."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una nota es un texto suelto, sin cuadro de respuesta. Sirve para dejar una aclaración, como «precio con impuesto incluido». Si esperas respuesta, elimina la nota y crea un comentario."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/comentarios",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la receta de un pastel, Marta pega una nota adhesiva junto al azúcar: «¿No es mucha?». Luis contesta debajo: «No, es para el grande». La receta sigue igual, y la duda queda al lado de lo que pregunta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La receta lleva 3 tazas de harina y 2 de azúcar. En la fila del azúcar, resaltada, hay una nota pegada. Marta pregunta si no es mucha y Luis contesta que no, que es para el pastel grande.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "ingrediente",
                  "resaltada": false
                },
                {
                  "nombre": "tazas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "harina"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "azúcar"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "la receta"
            },
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "dice",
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
                    "valor": "¿No es mucha?"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "No, es para el grande"
                  }
                ]
              ],
              "nombre": "nota pegada en azúcar"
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
            "value": "A preguntar algo sobre una celda, y a contestar, sin tocar su valor."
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
            "value": "Ana ve 84 en la comida y no sabe si incluye el desayuno del domingo. Si escribe su duda en la celda, borra el número y estropea la suma. Si la manda por teléfono, dentro de un mes nadie sabrá de qué celda hablaban."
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
            "value": "Escribe el comentario en la celda de la que hablas, no en la de al lado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/insert-comments-and-notes-in-excel",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El total sigue en 324, porque un comentario no cambia la celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Falta que alguien escriba 63 en C3. Después se puede resolver la conversación."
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
                    "value": "El de B2, resolver: queda guardado por si alguien pregunta por qué cambió. El de B3, contestar. El de B4, eliminar: es una prueba que no dice nada."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Que B2 tenga de verdad un 90. El mensaje no cambia la celda."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Contestar debajo de la pregunta ni resolverla al terminar: una nota no tiene conversación."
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
      "Nuevo comentario",
      "Resolver subproceso",
      "Nueva nota"
    ],
    "titulo": "Comentarios"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/compartir-un-libro": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que Leo ya corrigió la gasolina y que Ana quiere que desde hoy solo pueda mirar. ¿Tiene que mandarle otro archivo? ¿Qué hace Ana, paso a paso?"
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
            "value": "Compartir (Share) un libro es darle a otra persona acceso a tu archivo de la nube. No recibe una copia, sino un vínculo (link): una dirección de internet que abre tu libro. No es el vínculo que une dos libros con una fórmula, aunque se llame igual. Para cada persona eliges un permiso:"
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
                        "value": "Puede editar"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Can edit): lee y cambia el libro."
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
                        "value": "Puede ver"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Can view): solo lo lee."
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
            "value": "El permiso se puede cambiar o quitar cuando quieras. El cuadro Compartir tiene una lista con las personas y los vínculos que dan acceso, y ahí se cambia. En algunas versiones hay que pulsar antes el botón para administrar el acceso (Administrar acceso, Manage access)."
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
                "value": "Hace falta internet y una cuenta de Microsoft, que es gratis. Si no la tienes, lee los pasos y contesta las preguntas: no necesitas haberlo hecho. Si no hay con quién probar, usa otras direcciones de correo tuyas, y abre los vínculos en una ventana privada del navegador. En una ventana normal, Excel reconoce tu cuenta, la de Ana, y te deja escribir siempre."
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
                        "value": "Abre viaje.xlsx y pide guardar una copia (Archivo > Guardar como). Esta vez elige OneDrive - Personal. Si no aparece, inicia sesión con tu cuenta en esa misma página, o créala ahí."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe el nombre viaje-compartido y guarda:"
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
              "descripcion": "El cuadro Guardar como. La carpeta, resaltada, es OneDrive - Personal. El nombre de archivo es viaje-compartido y el tipo es Libro de Excel.",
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
                  "valor": "OneDrive - Personal"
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "viaje-compartido"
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
                  "valor": "Libro de Excel"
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
            "datos": [
              {
                "type": "text",
                "value": "Ese es el libro de la nube. viaje.xlsx se queda en tu computadora, como estaba."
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
                        "value": "Pulsa Compartir, arriba a la derecha de la ventana. Si sale una lista, elige otra vez Compartir."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe el correo de Leo. Al lado, elige Puede editar, y añade un mensaje. Mira también a quién abre el vínculo: si dice Cualquiera (Anyone), haz clic ahí y elige que entren solo las personas que escribas. Pulsa Enviar (Send):"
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
                "id": "excel-compartir",
                "nombre": "Excel · Compartir",
                "plantilla": "\"titulo\" \"personas\" \"permiso\" \"mensaje\" \"acceso\" \"botones\""
              },
              "descripcion": "El cuadro Compartir del libro viaje-compartido. En las personas está Leo. En el permiso, resaltado, está elegido Puede editar; la otra opción es Puede ver. El mensaje dice: Corrige tu gasolina, por favor. Abajo están los botones Copiar vínculo y Enviar.",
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
                  "valor": "Compartir viaje-compartido"
                },
                {
                  "activa": null,
                  "area": "personas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "People",
                  "es": "Personas",
                  "id": "personas",
                  "prefijo": "Para:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Leo"
                },
                {
                  "activa": null,
                  "area": "permiso",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de las personas, con la figura de un lápiz o de un ojo",
                  "elegido": "Puede editar",
                  "en": "Permission",
                  "es": "Permiso",
                  "id": "permiso",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Puede editar",
                    "Puede ver"
                  ]
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las personas",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": "Mensaje:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Corrige tu gasolina, por favor."
                },
                {
                  "activa": null,
                  "area": "acceso",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la parte baja del cuadro",
                  "elegido": null,
                  "en": "People with access",
                  "es": "Personas con acceso",
                  "id": "acceso",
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
                    "Copiar vínculo",
                    "Enviar"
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
                "value": "El cuadro cambia un poco según la versión, y puede tener más permisos en la lista."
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
                        "value": "Repite los pasos 3 y 4 con Eva, y elige Puede ver."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/compartir-un-libro/1",
        "resultado": [
          {
            "datos": {
              "descripcion": "Quién entra en viaje-compartido.xlsx. Ana, la dueña, lee y cambia. Leo lee y cambia. Eva lee y no cambia. Otra persona ni lee ni cambia.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "quién",
                      "resaltada": false
                    },
                    {
                      "nombre": "lee",
                      "resaltada": false
                    },
                    {
                      "nombre": "cambia",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Ana, la dueña"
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
                        "resaltada": false,
                        "valor": "Leo"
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
                        "resaltada": false,
                        "valor": "Eva"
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
                        "valor": "otra persona"
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
                      }
                    ]
                  ],
                  "nombre": "viaje-compartido.xlsx"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "A Leo y a Eva les llega un correo con el vínculo. Los dos abren el mismo libro, con el total en 324. Si Eva trata de escribir, Excel no la deja."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Un libro para tres"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un club de lectura lleva sus libros en lecturas.xlsx, guardado en la nube de Rosa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Rosa es la dueña del libro. Iván anota las fechas. Marta y Luis solo miran la lista.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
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
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "es la dueña"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "anota las fechas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "mira la lista"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "mira la lista"
                  }
                ]
              ],
              "nombre": "el club"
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
                    "value": "¿Qué permiso les da Rosa a los otros tres?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Luis guarda una copia de lecturas.xlsx en su computadora. Una semana después, Rosa le quita el acceso. ¿Qué puede leer Luis ahora?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Marta quiere corregir un título. ¿Qué dos caminos tiene?"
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
    "ensena": "compartir-libro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pegar en un grupo grande un vínculo que sirve para cualquiera. A los pocos días, el total cambió y nadie sabe quién fue."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un vínculo puede abrir a cualquiera o solo a algunas personas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos opciones. Con Cualquiera, resaltada, entra quien reciba el vínculo. Con Solo personas, entran las que elijas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "opción",
                  "resaltada": false
                },
                {
                  "nombre": "entra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Cualquiera"
                  },
                  {
                    "resaltada": true,
                    "valor": "quien lo reciba"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Solo personas"
                  },
                  {
                    "resaltada": false,
                    "valor": "las que elijas"
                  }
                ]
              ],
              "nombre": "a quién abre"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El nombre de la segunda cambia según la versión."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con Cualquiera y Puede editar, basta con que alguien reenvíe el vínculo para que un desconocido cambie el libro, sin decir su nombre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quita ese vínculo en la lista del cuadro Compartir. Después invita a cada persona por su correo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/compartir-un-libro",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A tu hermana le das una llave de tu casa: entra, riega las plantas y mueve lo que haga falta. A un amigo lo recibes de visita: mira, pero no toca nada. La casa es la misma para los dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En tu casa, tu hermana mira y cambia cosas. Tu amigo mira, pero no cambia nada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "mira",
                  "resaltada": false
                },
                {
                  "nombre": "cambia",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "tu hermana"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tu amigo"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "tu casa"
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
            "value": "A dejar entrar a otras personas en un libro guardado en la nube, y a decidir qué puede hacer cada una."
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
            "value": "Leo pagó la gasolina y debe corregirla él mismo. Eva solo quiere mirar cuánto le toca. Ana no quiere mandar copias por correo, porque ya vio lo que pasa."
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
            "value": "Da a cada quien el permiso más pequeño que le sirva."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/share-your-excel-workbook-with-others",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion",
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/contrasena-de-apertura"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. El libro es el mismo, y el vínculo de Leo también. Ana abre el cuadro Compartir, busca a Leo en la lista de quienes tienen acceso y cambia Puede editar por Puede ver."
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
                    "value": "Iván, Puede editar. Marta y Luis, Puede ver."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La copia, con lo que había ese día. El libro de Rosa, ya no: quitar el acceso no borra lo que alguien guardó."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Avisar a Rosa o a Iván para que lo corrijan, o pedirle a Rosa que cambie su permiso a Puede editar."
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
      "Puede editar",
      "Puede ver"
    ],
    "titulo": "Compartir un libro"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/contrasena-de-apertura": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ana manda viaje-secreto.xlsx por correo y escribe la contraseña en el mismo mensaje. ¿De quién protege el libro? ¿Qué harías en su lugar?"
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
                "value": "Cifrar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (encrypt) un archivo es transformar lo que contiene en signos que nadie entiende. Solo vuelve a leerse con la contraseña. En Excel el botón se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Cifrar con contraseña"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Encrypt with Password), y la contraseña que eliges es la "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "contraseña de apertura"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": Excel la pide antes de mostrar una sola celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No se parece a la de las dos fichas anteriores:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin saber la contraseña. Si es la de Proteger hoja, se puede leer, pero no cambiar las celdas bloqueadas. Si es la de Proteger libro, se puede leer, pero no cambiar sus hojas: ni borrarlas, ni moverlas, ni añadir otras. Si es la de apertura, resaltada, no se puede leer ni cambiar nada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tipo",
                  "resaltada": false
                },
                {
                  "nombre": "leer",
                  "resaltada": false
                },
                {
                  "nombre": "no puedes cambiar",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "hoja"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "celdas bloqueadas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "libro"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "sus hojas"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "apertura"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  },
                  {
                    "resaltada": true,
                    "valor": "nada"
                  }
                ]
              ],
              "nombre": "sin saber la contraseña"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Esas dos no cifran nada. Una hoja oculta tampoco es secreta: aunque no veas su pestaña, su contenido va en el archivo y se puede sacar de ahí."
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
                "value": "Trabaja en una copia. Así, si olvidas la contraseña, viaje.xlsx se puede seguir leyendo."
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
                        "value": "Abre viaje.xlsx, guarda una copia en la misma carpeta (Archivo > Guardar como) con el nombre viaje-secreto."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Archivo > Información (Info). Haz clic en el botón Proteger libro (Protect Workbook) de esa página y elige Cifrar con contraseña:"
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
                "id": "excel-informacion",
                "nombre": "Excel · Archivo > Información",
                "plantilla": "\"menu\" \"titulo\" \"boton\" \"lista\""
              },
              "descripcion": "La página Información del menú Archivo, con el libro viaje-secreto. El botón Proteger libro tiene la lista abierta: Abrir siempre como solo lectura, Cifrar con contraseña, Proteger hoja actual y Proteger estructura del libro. Está elegida Cifrar con contraseña, resaltada.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la página",
                  "elegido": "Información",
                  "en": "File menu",
                  "es": "Menú de Archivo",
                  "id": "menu-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Inicio",
                    "Nuevo",
                    "Abrir",
                    "Información",
                    "Guardar",
                    "Cerrar"
                  ]
                },
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la página",
                  "elegido": null,
                  "en": "Workbook name",
                  "es": "Nombre del libro",
                  "id": "libro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "viaje-secreto"
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del libro",
                  "elegido": null,
                  "en": "Page button",
                  "es": "Botón de la página",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Proteger libro"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Cifrar con contraseña",
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Abrir siempre como solo lectura",
                    "Cifrar con contraseña",
                    "Proteger hoja actual",
                    "Proteger estructura del libro"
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
                "value": "Este botón se llama igual que el de la cinta, pero abre una lista. Proteger hoja actual y Proteger estructura del libro son las que ya conoces. Tu lista puede tener más opciones. En Mac, la contraseña de apertura se pone en otro sitio: el comando de contraseñas (Passwords) del menú Archivo."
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
                        "value": "En el cuadro, escribe Lago-7 y pulsa Aceptar. Excel la pide otra vez, para comprobar que no te equivocaste. Escríbela igual."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Guarda el libro y ciérralo. La contraseña queda puesta al guardar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre viaje-secreto.xlsx."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/contrasena-de-apertura/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-contrasena",
                "nombre": "Excel · contraseña",
                "plantilla": "\"titulo\" \"mensaje\" \"contrasena\" \"advertencia\" \"botones\""
              },
              "descripcion": "El cuadro Contraseña que sale al abrir el libro. Dice que viaje-secreto.xlsx está protegido y tiene un campo de contraseña vacío, resaltado, y los botones Aceptar y Cancelar.",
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
                  "valor": "Contraseña"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "‘viaje-secreto.xlsx’ está protegido."
                },
                {
                  "activa": null,
                  "area": "contrasena",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": null,
                  "en": "Password",
                  "es": "Contraseña",
                  "id": "contrasena",
                  "prefijo": "Contraseña:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "advertencia",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la contraseña",
                  "elegido": null,
                  "en": "Caution",
                  "es": "Advertencia",
                  "id": "advertencia",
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
                "value": "Todavía no se ve ningún gasto. Escribe lago-7, con minúscula: Excel la rechaza, porque distingue las mayúsculas. Abre otra vez el archivo y escribe Lago-7. Ahora sí aparecen las dos hojas, igual que siempre."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el libro sin cambiar nada. Si algún día quieres quitarle la contraseña, ábrelo, repite el paso 2, borra lo que hay en el cuadro, pulsa Aceptar y guarda."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cerrar una copia con llave"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda tiene tres libros. Un empleado nuevo recibe los tres archivos y ninguna contraseña."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres libros. precios tiene la hoja protegida. sueldos tiene contraseña de apertura. turnos tiene la estructura protegida. Todas las protecciones llevan contraseña.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "libro",
                  "resaltada": false
                },
                {
                  "nombre": "cómo está guardado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "precios"
                  },
                  {
                    "resaltada": false,
                    "valor": "hoja protegida"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sueldos"
                  },
                  {
                    "resaltada": false,
                    "valor": "contraseña de apertura"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "turnos"
                  },
                  {
                    "resaltada": false,
                    "valor": "estructura protegida"
                  }
                ]
              ],
              "nombre": "los libros de la tienda"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las tres protecciones llevan contraseña. En la hoja de precios, todas las celdas están bloqueadas."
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
                    "value": "¿Qué libros puede leer?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿En cuál puede escribir en una celda?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En el libro turnos, la dueña ocultó una hoja con los precios de compra. ¿Puede estar segura de que el empleado no los verá? Si no, ¿qué debió hacer?"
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
    "ensena": "contrasena-de-apertura",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar la contraseña. Pasa un año, abres el libro y ninguna de las que pruebas funciona. Excel no tiene un botón de «olvidé mi contraseña», y Microsoft avisa de que no puede recuperarla. Los datos siguen en el archivo, pero ya no se pueden leer."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No tiene arreglo después; se evita antes. Anota la contraseña en un lugar seguro, lejos del archivo, el mismo día que la pones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/contrasena-de-apertura",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una postal la lee cualquiera que la tenga en la mano. Una carta dentro de una caja con llave, no: antes hay que abrir la caja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una postal la lee cualquiera. Lo que va en una caja con llave, resaltado, solo lo lee quien tenga la llave.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué mandas",
                  "resaltada": false
                },
                {
                  "nombre": "quién lo lee",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "una postal"
                  },
                  {
                    "resaltada": false,
                    "valor": "cualquiera"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "caja con llave"
                  },
                  {
                    "resaltada": true,
                    "valor": "quien tenga llave"
                  }
                ]
              ],
              "nombre": "viaja por correo"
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
            "value": "A guardar un libro de modo que nadie pueda leerlo sin la contraseña."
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
            "value": "Ana va a mandar por correo los gastos del viaje, con lo que debe cada quien. Protegió la hoja para que nadie cambie nada. Pero cualquiera a quien le llegue ese archivo puede abrirlo y leerlo todo."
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
            "value": "Proteger no es esconder. ¿Nadie más debe leerlo? Entonces hay que cifrarlo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/protect-an-excel-file",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteger-la-estructura-del-libro"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "De casi nadie: quien lea ese correo tiene la caja y la llave."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay que mandar la contraseña por otro camino, por ejemplo en una llamada."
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
                    "value": "precios y turnos. sueldos no se abre."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En turnos. Su protección cuida las hojas, no lo que se escribe en ellas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No. Con la estructura protegida no puede mostrar la hoja, pero los precios van dentro del archivo que recibió, sin cifrar. Antes de entregarlo, debió pasar esos precios a otro libro, con contraseña de apertura, y mandar turnos sin esa hoja."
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
      "contraseña de apertura",
      "Cifrar con contraseña",
      "cifrar",
      "cifrado"
    ],
    "titulo": "Contraseña para abrir un libro"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ana guarda el libro en la nube y deja entrar a Leo y a Eva. Leo corrige la gasolina, y Eva, la comida. ¿Cuántos libros hay, y qué correcciones ve Ana? Esa noche, Eva guarda una copia en su computadora. ¿Verá en ella lo que Leo corrija mañana?"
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
                    "value": "Un libro guardado en una carpeta de tu computadora es un archivo tuyo. Si se lo mandas a alguien, recibe una "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "copia"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ": otro archivo. Desde ese momento, lo que cambies en uno no pasa al otro."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un libro guardado "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "en la nube"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (in the cloud) está en computadoras de una empresa, conectadas a internet, y entras a él con tu cuenta, es decir, con tu correo y una contraseña. Las personas que tú elijas abren ese mismo archivo, no una copia. La nube de Microsoft, la empresa que hace Excel, se llama "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "OneDrive"
                      }
                    ],
                    "type": "strong"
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
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El nombre del grupo junta tres asuntos: con qué formato se guarda un libro, cómo protegerlo de los descuidos y de quien no debe leerlo, y cómo trabajar varias personas en él. Al final verás qué hacer cuando se borra un dato o cuando un libro cambia de nombre."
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
                        "value": "Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Gastos y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige la de tus documentos (Documentos, Documents). En el nombre del archivo escribe viaje. Deja el tipo que propone Excel y pulsa el botón para guardar (Guardar, Save). Usarás viaje.xlsx en todo este grupo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta tabla empezando en A1. Donde dice (vacío), no escribas nada. Las celdas de la columna importe con un signo igual son fórmulas; si tu Excel está en español, escribe SUMA en lugar de SUM."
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
              "descripcion": "La tabla de gastos, con sus títulos en la fila 1. Cabaña, la pagó Ana, 180. Gasolina, Leo, 60. Comida, Eva, 84. Total, con la fórmula =SUM(C2:C4). Personas, 3. Cada uno, con la fórmula =C5/C6.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "gasto",
                      "resaltada": false
                    },
                    {
                      "nombre": "pagó",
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
                        "valor": "cabaña"
                      },
                      {
                        "resaltada": false,
                        "valor": "Ana"
                      },
                      {
                        "resaltada": false,
                        "valor": "180"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "gasolina"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": false,
                        "valor": "60"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "comida"
                      },
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      },
                      {
                        "resaltada": false,
                        "valor": "84"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "total"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "=SUM(C2:C4)"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "personas"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "cada uno"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "=C5/C6"
                      }
                    ]
                  ],
                  "nombre": "Gastos, desde A1"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El total es 324 y a cada uno le tocan 108. Guarda el libro (Archivo > Guardar; en inglés, Save)."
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
                        "value": "Ahora haz la copia de Leo. Pulsa otra vez Archivo > Guardar como, elige la misma carpeta y escribe el nombre viaje-leo. Si en el menú no está Guardar como, lee antes la nota del final de esta ficha."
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
                "id": "excel-guardar-como",
                "nombre": "Excel · Guardar como",
                "plantilla": "\"titulo\" \"carpeta\" \"nueva\" \"nombre\" \"tipo\" \"botones\""
              },
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo, resaltado, es viaje-leo y el tipo es Libro de Excel. Abajo están los botones Guardar y Cancelar.",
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
                  "resaltada": false,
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
                  "valor": "viaje-leo"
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
                  "valor": "Libro de Excel"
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
            "datos": [
              {
                "type": "text",
                "value": "Pulsa Guardar. La barra de título dice viaje-leo: ya no estás en viaje.xlsx, sino en su copia."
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
                        "value": "Leo encontró el recibo de la cabaña: costó 210. En C2 escribe 210 y pulsa Entrar. Guarda y cierra el libro."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre viaje.xlsx (Archivo > Abrir; en inglés, Open) y selecciona C5."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion/1",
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
              "descripcion": "La hoja Gastos del libro viaje.xlsx. Cabaña, Ana, 180. Gasolina, Leo, 60. Comida, Eva, 84. El total es 324, son 3 personas y a cada uno le tocan 108. C5 está seleccionada y la barra de fórmulas muestra =SUM(C2:C4).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "324"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "108"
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
                  "valor": "viaje.xlsx - Excel"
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
                  "valor": "=SUM(C2:C4)"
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
                  "activa": "Gastos",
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
                    "Gastos"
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
                "value": "En viaje.xlsx la cabaña sigue en 180. La corrección está solo en la copia:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "En viaje.xlsx la cabaña es 180 y el total, 324. En viaje-leo.xlsx, resaltado, la cabaña es 210 y el total, 354.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "libro",
                      "resaltada": false
                    },
                    {
                      "nombre": "cabaña",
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
                        "resaltada": false,
                        "valor": "viaje"
                      },
                      {
                        "resaltada": false,
                        "valor": "180"
                      },
                      {
                        "resaltada": false,
                        "valor": "324"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "viaje-leo"
                      },
                      {
                        "resaltada": true,
                        "valor": "210"
                      },
                      {
                        "resaltada": true,
                        "valor": "354"
                      }
                    ]
                  ],
                  "nombre": "los dos libros"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Ningún libro sabe que el otro existe. Con un solo libro en la nube, Leo habría corregido ese mismo archivo, y los tres verían 354. Más adelante, en este mismo grupo, verás cómo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Guardar un libro y su copia"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Marta organiza una fiesta con el libro fiesta.xlsx. Se lo manda por correo a dos amigos, y cada uno cambia una cosa en el suyo. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El libro de Marta tiene 8 sillas a 5 y 2 mesas a 20. Marta no cambia nada en el suyo. Rosa cambia en el suyo las sillas a 10. Iván cambia en el suyo las mesas a 3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cosa",
                  "resaltada": false
                },
                {
                  "nombre": "cuántas",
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
                    "valor": "sillas"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "mesas"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "fiesta.xlsx, el de Marta"
            },
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "en su libro",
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
                    "valor": "nada"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "10 sillas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "3 mesas"
                  }
                ]
              ],
              "nombre": "lo que cambia cada quien"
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
                    "value": "¿Qué total calcula cada uno de los tres libros?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cuál es el total con los dos cambios? ¿En qué libro está?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Marta tiene los tres archivos en su computadora. ¿Qué debe hacer para que su libro sea el bueno?"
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
    "ensena": "libro-en-la-nube",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Abrir el libro original para cada cambio y guardarlo con otro nombre. Un mes después, la carpeta se ve así:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una carpeta con tres archivos. viaje-final tiene la cabaña nueva. viaje-final2 tiene la comida nueva. viaje-ahora-si tiene la gasolina nueva.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "archivo",
                  "resaltada": false
                },
                {
                  "nombre": "tiene",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "viaje-final"
                  },
                  {
                    "resaltada": false,
                    "valor": "la cabaña nueva"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "viaje-final2"
                  },
                  {
                    "resaltada": false,
                    "valor": "la comida nueva"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "viaje-ahora-si"
                  },
                  {
                    "resaltada": false,
                    "valor": "la gasolina nueva"
                  }
                ]
              ],
              "nombre": "la carpeta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada archivo salió del original, no del anterior, y a los tres les falta algo. El nombre no lo dice."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para arreglarlo, elijan un libro, pasen a él los otros dos cambios y aparten los demás. Desde ese día, todos usan solo ese."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La lista de compras está pegada en el refrigerador. Todos escriben en la misma, así que siempre está completa. Si cada quien se lleva una fotocopia, lo que uno escribe en la suya no aparece en las demás."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con una sola lista, Leo escribe huevos y Eva, café, y los tres ven las dos cosas. Con una fotocopia cada uno, los huevos solo los ve Leo y el café solo lo ve Eva.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "escribe",
                  "resaltada": false
                },
                {
                  "nombre": "lo ven",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": "huevos"
                  },
                  {
                    "resaltada": false,
                    "valor": "los tres"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "café"
                  },
                  {
                    "resaltada": false,
                    "valor": "los tres"
                  }
                ]
              ],
              "nombre": "una sola lista"
            },
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "escribe",
                  "resaltada": false
                },
                {
                  "nombre": "lo ven",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": "huevos"
                  },
                  {
                    "resaltada": true,
                    "valor": "solo Leo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "café"
                  },
                  {
                    "resaltada": true,
                    "valor": "solo Eva"
                  }
                ]
              ],
              "nombre": "una fotocopia cada uno"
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
            "value": "En algunas computadoras, la carpeta de documentos ya está dentro de OneDrive. Lo notas porque, después de guardar, el menú Archivo ofrece guardar una copia (Guardar una copia, Save a Copy) y no Guardar como. Para que los ejemplos te salgan igual, guarda el libro en la carpeta de descargas (Descargas, Downloads), que suele estar solo en tu computadora, y usa esa carpeta donde aquí dice Documentos."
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
            "value": "A distinguir una copia de un libro del libro mismo, y a saber por qué importa cuando lo usan varias personas."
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
            "value": "Ana, Leo y Eva vuelven de un viaje. Ana lleva los gastos en un libro de Excel y se lo manda por correo a los otros dos. Leo corrige un número y Eva, otro. Ahora hay tres libros con el mismo nombre, y ninguno tiene las dos correcciones."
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
            "value": "Antes de corregir un libro que usa más gente, pregunta cuál es el bueno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/definicion",
      "analisis-de-datos/excel/agregaciones/sum",
      "analisis-de-datos/excel/formulas-y-operadores/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay un libro, y Ana ve las dos correcciones."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No. La copia de Eva es otro archivo, y se queda con lo que había esa noche. Para ver lo de Leo tiene que abrir el libro de la nube."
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
                    "value": "El de Marta, 8 × 5 + 2 × 20 = 80. El de Rosa, 50 + 40 = 90. El de Iván, 40 + 60 = 100."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "50 + 60 = 110. No está en ninguno."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribir en su libro 10 sillas y 3 mesas, y avisar a los otros dos de que ya no usen los suyos. Con un solo libro en la nube no habría hecho falta."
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
      "en la nube",
      "OneDrive"
    ],
    "titulo": "Archivos, colaboración y protección"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/historial-de-versiones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ana restaura la versión de las 18:05. A las 18:30, Leo había cambiado la comida de 84 a 88. ¿Qué número queda en la comida? ¿Por qué?"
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
                "value": "historial de versiones"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Version History) es la lista de versiones anteriores de un libro que OneDrive va guardando mientras se trabaja en él. De cada una dice la fecha, la hora y quién cambió el libro. Puedes abrirla para mirarla o restaurarla (Restaurar, Restore): el libro vuelve a ser como era entonces."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "OneDrive no las guarda para siempre: las más viejas se van borrando."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo lo tienen los libros guardados en la nube. Con un libro de tu computadora, haz tú la foto: antes de un cambio grande, guarda una copia con la fecha en el nombre y no trabajes en ella."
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
                "value": "Necesitas viaje-compartido.xlsx, el libro de la nube de las fichas anteriores. Si no lo tienes, sigue el ejemplo con las figuras."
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
                        "value": "Abre viaje-compartido.xlsx. Después de «Coautoría», tiene 186 en C2, 63 en C3 y un total de 333. Si acabas de hacer esa ficha, cierra el libro, espera unos minutos y ábrelo otra vez, para que OneDrive guarde esta versión."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Borra un dato a propósito: selecciona C3 y pulsa la tecla de borrar (Suprimir, Delete). El total baja a 270 y a cada uno le tocan 90. Espera otra vez unos minutos y cierra el libro."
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
              "descripcion": "viaje-compartido.xlsx después del borrado. La cabaña es 186, la gasolina está vacía y la comida es 84. El total es 270 y a cada uno le tocan 90. C5 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "186"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "270"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "90"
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
                  "valor": "viaje-compartido.xlsx - Excel"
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
                  "valor": "=SUM(C2:C4)"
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
                  "activa": "Gastos",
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
                    "Gastos",
                    "Personas"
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
                        "value": "Abre otra vez el libro. Haz clic en su nombre, arriba, en la barra de título, y elige Historial de versiones. También está en la página de información del libro (Archivo > Información; en inglés, Info). Se abre un panel a la derecha:"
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
                "id": "excel-historial-de-versiones",
                "nombre": "Excel · Historial de versiones",
                "plantilla": "\"titulo\" \"versiones\" \"acciones\""
              },
              "descripcion": "El panel Historial de versiones. Tiene tres versiones, de la más nueva a la más vieja: 9 de febrero de 2026 a las 18:40, de Leo; el mismo día a las 18:05, de Ana, elegida y resaltada; y 8 de febrero a las 21:10, de Ana. Debajo está la acción Abrir versión.",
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Historial de versiones"
                },
                {
                  "activa": null,
                  "area": "versiones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título, de la más nueva a la más vieja",
                  "elegido": "2/9/2026 18:05 · Ana",
                  "en": "Versions list",
                  "es": "Lista de versiones",
                  "id": "versiones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "2/9/2026 18:40 · Leo",
                    "2/9/2026 18:05 · Ana",
                    "2/8/2026 21:10 · Ana"
                  ]
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la versión elegida",
                  "elegido": null,
                  "en": "Actions",
                  "es": "Acciones",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Abrir versión"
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
                "value": "Las fechas y los nombres serán los tuyos. OneDrive no guarda una versión por cada cambio, sino de rato en rato."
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
                        "value": "Abre la versión anterior al borrado (Abrir versión, Open version). Aparece en otra ventana, solo para leer. Comprueba que C3 tiene 63. Si ninguna versión lo tiene, mira una cualquiera, ciérrala y vuelve a escribir 63 a mano."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En esa misma ventana, arriba de la hoja, pulsa el botón para restaurarla (Restaurar, Restore)."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/historial-de-versiones/1",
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
              "descripcion": "viaje-compartido.xlsx después de restaurar. La cabaña es 186, la gasolina vuelve a ser 63 y la comida es 84. El total es 333 y a cada uno le tocan 111. C5 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "186"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "63"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "333"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "111"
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
                  "valor": "viaje-compartido.xlsx - Excel"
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
                  "valor": "=SUM(C2:C4)"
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
                  "activa": "Gastos",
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
                    "Gastos",
                    "Personas"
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
                "value": "El libro es otra vez el de antes del borrado, para todos los que lo usan."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Recuperar la gasolina"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la rifa de una escuela, cada quien anota lo que vendió. Estas son las tres últimas versiones de rifa.xlsx:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres versiones. El lunes: Ana 10, Luis 20 y Eva 15. El martes, además, Iván 25. Hoy: Ana 10, Iván 25 y Rosa 5; faltan Luis y Eva.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "lunes",
                  "resaltada": false
                },
                {
                  "nombre": "martes",
                  "resaltada": false
                },
                {
                  "nombre": "hoy",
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
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": true,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": true,
                    "valor": "falta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "falta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "aún no"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  },
                  {
                    "resaltada": true,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "aún no"
                  },
                  {
                    "resaltada": false,
                    "valor": "aún no"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "lo que dice cada versión"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Donde dice «aún no», esa persona todavía no había anotado su venta. Hoy alguien borró a Luis y a Eva sin querer."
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
                    "value": "¿Cuánto suma cada versión?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cuánto sumaría el libro si restauras la del martes? ¿Qué se pierde?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué harías tú, y cuánto suma el libro al terminar?"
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
    "ensena": "historial-de-versiones",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Restaurar una versión vieja por una sola celda. El lunes alguien borra un dato. El viernes lo notas y restauras la versión del domingo. El dato vuelve, pero el libro ya no tiene lo que el equipo anotó de lunes a viernes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si después del error hubo cambios buenos, no restaures. Abre la versión vieja, copia solo la celda que falta y pégala en el libro de hoy."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Ya la restauraste? Lo del viernes no se perdió: el libro de ese día también quedó en el historial. Restaura esa versión y después copia solo la celda de la vieja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/historial-de-versiones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una familia construye su casa y toma una foto cada semana. Si un día alguien derriba una pared, en la foto de la semana anterior se ve cómo era."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres fotos. En la semana 1 hay 4 paredes y ninguna ventana. En la 2, 5 paredes y 3 ventanas. En la 3, 7 ventanas y 4 paredes, resaltado: falta una pared.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "semana",
                  "resaltada": false
                },
                {
                  "nombre": "paredes",
                  "resaltada": false
                },
                {
                  "nombre": "ventanas",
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
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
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
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "fotos de la obra"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la foto de la semana 2 está la pared que falta. Pero a esa foto también le falta algo: las 4 ventanas que se pusieron después. Con un libro puedes hacer algo más que mirar la foto: volver a ese día."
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
            "value": "A abrir tu libro tal como estaba en otro momento y a recuperar algo que se borró."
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
            "value": "En viaje-compartido.xlsx, alguien borró la gasolina. El Autoguardado guardó también ese error, y quien lo hizo ya cerró el libro. Deshacer no sirve: solo deshace lo que hiciste tú desde que lo abriste."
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
            "value": "Antes de restaurar, pregunta qué se anotó después de esa hora."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/restore-a-previous-version-of-an-excel-file",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Queda 84. Restaurar trae el libro entero de esa hora, y a las 18:05 la comida todavía era 84. El cambio de Leo se va con el error."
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
                    "value": "El lunes, 45. El martes, 70. Hoy, 40."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sumaría 70. Se pierden los 5 de Rosa."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Abrir la versión del martes, copiar las filas de Luis y de Eva y pegarlas en el libro de hoy: 40 + 20 + 15 = 75."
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
      "historial de versiones"
    ],
    "titulo": "Historial de versiones"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteccion-de-hoja-y-libro": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que la proteges otra vez igual que hoy. Llega una cuarta persona al viaje y hay que escribir 4 en C6. ¿Excel te deja? Si no, ¿qué harías para que la próxima vez se pueda?"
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
                    "value": "Cada celda tiene una marca que se llama "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Bloqueada"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Locked). Viene puesta en todas. Por sí sola no hace nada."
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
                        "value": "Proteger hoja"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Protect Sheet) activa las marcas. Desde ese momento, una "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "celda bloqueada"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " no se puede cambiar, y una "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "celda desbloqueada"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ", sí. Tampoco se puede poner ni quitar la marca."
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
                        "value": "Desproteger hoja"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Unprotect Sheet) deja todo como al principio: las marcas siguen, pero no hacen nada."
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
            "value": "La contraseña es opcional. Sin ella, cualquiera puede desproteger la hoja. Y aun con ella, Microsoft advierte que esto no es una medida de seguridad: evita descuidos, pero no detiene a quien esté decidido a cambiar la hoja."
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
                "value": "Leo podrá escribir en la lista de gastos, pero no en las cuentas de abajo."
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
                        "value": "Abre viaje.xlsx, ve a la hoja Gastos y selecciona A2:C4."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Ctrl+1 (en Mac, Cmd+1). Se abre el cuadro Formato de celdas (Format Cells). Elige la pestaña Proteger (Protection) y quita la marca de Bloqueada:"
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
                "id": "excel-formato-de-celdas",
                "nombre": "Excel · Formato de celdas",
                "plantilla": "\"titulo\" \"pestanas\" \"opciones\" \"botones\""
              },
              "descripcion": "El cuadro Formato de celdas con la pestaña Proteger elegida. Las opciones, resaltadas, son Bloqueada y Oculta, las dos sin marcar.",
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
                  "valor": "Formato de celdas"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Proteger",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Número",
                    "Alineación",
                    "Fuente",
                    "Borde",
                    "Relleno",
                    "Proteger"
                  ]
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las pestañas",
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
                    "☐ Bloqueada",
                    "☐ Oculta"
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
            "datos": [
              {
                "type": "text",
                "value": "Pulsa Aceptar. No se nota nada: solo quitaste los ganchos. La otra opción, Oculta (Hidden), sirve para que no se vea la fórmula; déjala como está."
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
                        "value": "Pulsa Proteger hoja, en la pestaña Revisar (Review) de la cinta:"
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
              "descripcion": "La cinta de Excel con la pestaña Revisar elegida y el botón Proteger hoja, resaltado.",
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
                  "elegido": "Revisar",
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
                    "Fórmulas",
                    "Datos",
                    "Revisar",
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Proteger hoja"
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
                        "value": "En el cuadro, deja vacía la contraseña y no toques la lista:"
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
                "id": "excel-proteger-hoja",
                "nombre": "Excel · Proteger hoja",
                "plantilla": "\"titulo\" \"contenido\" \"contrasena\" \"permisos\" \"botones\""
              },
              "descripcion": "El cuadro Proteger hoja. Arriba está marcado Proteger hoja y contenido de celdas bloqueadas. La contraseña, resaltada, está vacía. En la lista de permisos están marcadas Seleccionar celdas bloqueadas y Seleccionar celdas desbloqueadas. Formato de celdas y Formato de columnas están sin marcar.",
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
                  "valor": "Proteger hoja"
                },
                {
                  "activa": null,
                  "area": "contenido",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "What is protected",
                  "es": "Qué se protege",
                  "id": "contenido",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Proteger hoja y contenido de celdas bloqueadas"
                },
                {
                  "activa": null,
                  "area": "contrasena",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del primer cuadrito",
                  "elegido": null,
                  "en": "Password",
                  "es": "Contraseña",
                  "id": "contrasena",
                  "prefijo": "Contraseña para desproteger la hoja:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "permisos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": null,
                  "en": "Permissions list",
                  "es": "Lista de permisos",
                  "id": "permisos",
                  "prefijo": "Permitir a los usuarios de esta hoja de cálculo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☑ Seleccionar celdas bloqueadas",
                    "☑ Seleccionar celdas desbloqueadas",
                    "☐ Formato de celdas",
                    "☐ Formato de columnas"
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
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra solo el principio de la lista. Dice qué más podrán hacer los demás, como dar formato o insertar filas. Pulsa Aceptar."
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
                        "value": "Haz de Leo. En C3 escribe 63 y pulsa Entrar. Te deja, y el total cambia. Después selecciona C5 y trata de escribir 300."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteccion-de-hoja-y-libro/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-aviso",
                "nombre": "Excel · aviso",
                "plantilla": "\"titulo\" \"mensaje\" \"botones\""
              },
              "descripcion": "Un aviso de Excel. Dice que la celda está en una hoja protegida y que, para cambiarla, hay que desproteger la hoja. Abajo está el botón Aceptar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del aviso",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Microsoft Excel"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del aviso",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "La celda está en una hoja protegida. Para cambiarla, desproteja la hoja."
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del aviso",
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
                    "Aceptar"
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
                "value": "El texto exacto cambia según la versión de Excel. Pulsa Aceptar. La fórmula de C5 sigue en su sitio, y ya suma los 63 de Leo:"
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
              "descripcion": "La hoja Gastos con la gasolina en 63. El total es 327 y a cada uno le tocan 109. C5 está seleccionada y la barra de fórmulas, resaltada, conserva =SUM(C2:C4).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "63"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "327"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "109"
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
                  "valor": "viaje.xlsx - Excel"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=SUM(C2:C4)"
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
                  "activa": "Gastos",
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
                    "Gastos",
                    "Personas"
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
                "value": "Para la ficha siguiente, vuelve a escribir 60 en C3, pulsa Revisar > Desproteger hoja y guarda el libro. El botón es el mismo de antes: cambia de nombre mientras la hoja está protegida."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Proteger fórmulas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para correr en una carrera se pagan 3 por kilómetro. Los corredores se anotan en esta hoja, uno por fila, hasta la fila 21:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una hoja con los títulos nombre, kilómetros y precio en la fila 1. En las filas siguientes, nombre y kilómetros están vacíos y precio tiene una fórmula: =B2*3 en la fila 2 y =B3*3 en la fila 3. Sigue igual.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "kilómetros",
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
                    "valor": "(vacío)"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B3*3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "…"
                  },
                  {
                    "resaltada": false,
                    "valor": "…"
                  },
                  {
                    "resaltada": false,
                    "valor": "…"
                  }
                ]
              ],
              "nombre": "carrera, desde A1"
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
                    "value": "¿Qué rango desbloqueas para que puedan anotarse y no toquen los precios?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La proteges sin contraseña. A la semana, C8 tiene un 5 escrito. Tú desbloqueaste solo lo que debías. ¿Qué pudo pasar?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Arreglas C8 y vuelves a proteger la hoja, igual que antes. Un corredor selecciona B1, donde dice kilómetros, y escribe distancia. ¿Qué pasa?"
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
    "ensena": "proteger-hoja",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Proteger la hoja sin desbloquear nada antes. Le mandas el libro a Leo, trata de escribir su gasolina en C3 y le sale el mismo aviso que a ti en C5."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Todas las celdas vienen bloqueadas, así que al proteger la hoja no se puede escribir en ninguna. Desprotege la hoja, desbloquea las celdas donde los demás deben escribir y protégela de nuevo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteccion-de-hoja-y-libro",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un mueble tiene varios cajones y una palanca. Cada cajón trae un gancho. Con la palanca arriba, los ganchos no hacen nada. Al bajarla, sujeta por el gancho todos los cajones que lo tengan. Si quieres seguir abriendo el de los lápices, le quitas antes el gancho."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El cajón de los lápices no tiene gancho y el de los papeles sí. Con la palanca arriba se abren los dos. Con la palanca abajo se abre el de los lápices, y el de los papeles, resaltado, no.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cajón",
                  "resaltada": false
                },
                {
                  "nombre": "gancho",
                  "resaltada": false
                },
                {
                  "nombre": "se abre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lápices"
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
                    "valor": "papeles"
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
              "nombre": "con la palanca arriba"
            },
            {
              "columnas": [
                {
                  "nombre": "cajón",
                  "resaltada": false
                },
                {
                  "nombre": "gancho",
                  "resaltada": false
                },
                {
                  "nombre": "se abre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lápices"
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
                    "resaltada": true,
                    "valor": "papeles"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "con la palanca abajo"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una hoja, el gancho es una marca que lleva cada celda, y la palanca es un botón."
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
            "value": "A dejar que otras personas escriban en unas celdas de tu hoja y no puedan borrar las demás."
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
            "value": "Le dejas viaje.xlsx a Leo para que corrija sus gastos. Sin darse cuenta, escribe 300 encima del total. La fórmula desaparece, y desde entonces el total dice 300 aunque cambien los gastos."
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
            "value": "Primero decide dónde se puede escribir; la protección va al final."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/proteger-una-hoja-de-c%C3%A1lculo-3179efdb-1285-4d49-a9c3-f4ca36276de6",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. C6 no está en A2:C4, así que conserva su marca de bloqueada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Desprotege la hoja, quita la marca de Bloqueada en C6 y vuelve a protegerla. El orden importa, porque con la hoja protegida esa marca no se puede quitar."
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
                    "value": "A2:B21, el nombre y los kilómetros de cada corredor."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien desprotegió la hoja, cosa que sin contraseña puede hacer cualquiera, y escribió encima de la fórmula."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sale el aviso, y B1 sigue diciendo kilómetros. No está en el rango que desbloqueaste, así que conserva su marca."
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
      "Proteger hoja",
      "Desproteger hoja",
      "celda bloqueada",
      "celdas bloqueadas",
      "celda desbloqueada",
      "celdas desbloqueadas"
    ],
    "titulo": "Proteger una hoja"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteger-la-estructura-del-libro": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar el libro, que su estructura está protegida. Leo quiere hacer tres cambios. ¿Cuáles puede?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Leo quiere escribir 65 en C3 de Gastos, añadir otra hoja al final y llamar Amigos a la hoja Personas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cambio",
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
                    "valor": "escribir 65"
                  },
                  {
                    "resaltada": false,
                    "valor": "Gastos, C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "otra hoja"
                  },
                  {
                    "resaltada": false,
                    "valor": "al final"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "llamarla Amigos"
                  },
                  {
                    "resaltada": false,
                    "valor": "hoja Personas"
                  }
                ]
              ],
              "nombre": "lo que quiere Leo"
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
                "value": "estructura del libro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es el conjunto de sus hojas: cuáles hay, cómo se llaman y en qué orden están."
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
                "value": "Proteger libro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Protect Workbook) impide cambiarla. Con la estructura protegida no se puede añadir, eliminar, renombrar, mover ni copiar una hoja. Tampoco ocultarla, que es quitar su pestaña de la vista sin borrarla, ni volver a mostrarla. Dentro de cada hoja se puede escribir como siempre. La contraseña es opcional, igual que en la ficha anterior."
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
                        "value": "Abre viaje.xlsx. Pulsa Proteger libro, en la pestaña Revisar (Review) de la cinta, al lado de Proteger hoja:"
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
              "descripcion": "La cinta de Excel con la pestaña Revisar elegida y el botón Proteger libro, resaltado.",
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
                  "elegido": "Revisar",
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
                    "Fórmulas",
                    "Datos",
                    "Revisar",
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Proteger libro"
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
                        "value": "En el cuadro, comprueba que Estructura (Structure) está marcada. La otra opción, Ventanas (Windows), solo servía en versiones viejas: déjala sin marcar. Deja vacía la contraseña y pulsa Aceptar:"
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
                "id": "excel-proteger-estructura",
                "nombre": "Excel · Proteger estructura y ventanas",
                "plantilla": "\"titulo\" \"contrasena\" \"opciones\" \"botones\""
              },
              "descripcion": "El cuadro Proteger estructura y ventanas. La contraseña, opcional, está vacía. Debajo, resaltadas, están las opciones: Estructura, marcada, y Ventanas, sin marcar. Abajo están los botones Aceptar y Cancelar.",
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
                  "valor": "Proteger estructura y ventanas"
                },
                {
                  "activa": null,
                  "area": "contrasena",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Password",
                  "es": "Contraseña",
                  "id": "contrasena",
                  "prefijo": "Contraseña (opcional):",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la contraseña",
                  "elegido": null,
                  "en": "Protect workbook for",
                  "es": "Qué se protege en el libro",
                  "id": "opciones",
                  "prefijo": "Proteger en el libro",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☑ Estructura",
                    "☐ Ventanas"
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
            "datos": [
              {
                "type": "text",
                "value": "El botón Proteger libro se queda resaltado. Es la señal de que la estructura está protegida."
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
                        "value": "Haz clic derecho en la pestaña Gastos."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteger-la-estructura-del-libro/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu-contextual",
                "nombre": "Excel · menú del botón derecho",
                "plantilla": "\"celda\" \"elemento\" \"menu\" \"submenu\""
              },
              "descripcion": "Parte del menú que se abre con el clic derecho en la pestaña Gastos. Insertar, Eliminar, Cambiar nombre, Mover o copiar, Ocultar y Mostrar están en gris. Seleccionar todas las hojas no está en gris.",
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
                  "valor": "la pestaña Gastos"
                },
                {
                  "activa": null,
                  "apagados": [
                    "Insertar…",
                    "Eliminar",
                    "Cambiar nombre",
                    "Mover o copiar…",
                    "Ocultar",
                    "Mostrar…"
                  ],
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al ratón",
                  "elegido": null,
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
                    "Mover o copiar…",
                    "Ocultar",
                    "Mostrar…",
                    "Seleccionar todas las hojas"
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
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra solo una parte del menú. Las opciones en gris no hacen nada al pulsarlas: nadie puede borrar Gastos por descuido."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Dentro de la hoja todo sigue igual. Escribe 63 en C3: Excel te deja, y el total pasa a 327. Vuelve a escribir 60."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Para quitar la protección, pulsa otra vez Proteger libro. Hazlo ahora y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cuidar las hojas del viaje"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una maestra lleva las notas en un libro con 10 hojas, una por mes de clase. En cada hoja, la columna del promedio tiene fórmulas. Le pasaron tres cosas:"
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
                    "value": "Alguien eliminó la hoja de marzo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien escribió un 9 encima de un promedio."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien puso junio delante de enero."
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
            "value": "Di qué botón evita cada una. ¿Cuántas veces tiene que proteger la maestra para evitar las tres en todo el libro?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "proteger-libro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Proteger el libro y creer que las fórmulas están a salvo. Leo escribe 300 en C5, encima del total. Excel no le avisa, la fórmula desaparece y el total se queda en 300."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El candado está en las argollas, no en las páginas. Para cuidar las celdas hace falta Proteger hoja, y se hace en cada hoja. Las dos protecciones se pueden usar a la vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteger-la-estructura-del-libro",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un cuaderno de argollas guarda hojas de papel. Si les pones un candado a las argollas, nadie puede sacar una hoja, meter otra ni cambiarlas de orden. Pero el cuaderno se abre, y se puede escribir en cada página."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el candado en las argollas se puede escribir en una página, resaltado. No se puede sacar una página, meter otra ni cambiarlas de orden.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quieres",
                  "resaltada": false
                },
                {
                  "nombre": "se puede",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "escribir en una página"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sacar una página"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "meter otra página"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cambiarlas de orden"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "argollas con candado"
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
            "value": "A impedir que alguien borre, añada o cambie de nombre las hojas de tu libro."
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
            "value": "La hoja Personas de viaje.xlsx lee sus números de la hoja Gastos. Eva cree que Gastos sobra y la elimina. Todas las cuentas de Personas pasan a decir "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": ", y borrar una hoja no se puede deshacer."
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
            "value": "¿El peligro está dentro de una hoja o en sus pestañas? De eso depende el botón."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/proteger-un-libro-7e365a4d-3e89-4616-84ca-1931257c1517",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/proteccion-de-hoja-y-libro",
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo el primero, porque ocurre dentro de una hoja. Los otros dos cambian la estructura: uno añade una hoja y el otro cambia un nombre."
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
                    "value": "Proteger libro. Eliminar una hoja cambia la estructura."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Proteger hoja. Es un cambio dentro de una hoja."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Proteger libro. El orden de las hojas también es parte de la estructura."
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
            "value": "Tiene que hacerlo 11 veces: Proteger libro, una sola vez, porque vale para todas las hojas, y Proteger hoja, 10 veces, una en cada mes. Antes de cada una debe desbloquear las celdas donde se escriben las notas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Proteger libro",
      "estructura del libro"
    ],
    "titulo": "Proteger la estructura del libro"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/vinculos-externos": {
    "anticipa": [
      "habilitar-contenido"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar los libros, que cambias la playa a 250 y, en viaje-lago.xlsx, la gasolina de 60 a 70. Guardas y actualizas los vínculos. ¿Qué muestra cada fila de vacaciones.xlsx?"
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
                "value": "vínculo externo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (external link) es otro nombre del vínculo de libro, la referencia a una celda de otro archivo. Ese otro archivo es el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "libro de origen"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (source workbook). El tuyo guarda dos cosas: dónde está el libro de origen y el último valor que leyó. Si no lo encuentra, se queda con ese valor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el panel Vínculos de libro (Workbook Links) están los dos arreglos:"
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
                    "value": "Cambiar origen (Change Source): le dices cuál es ahora el libro de origen."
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
                        "value": "Romper vínculos"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Break Links): cada fórmula que lee ese libro se convierte en el número que muestra en ese momento, aunque sea viejo. No se puede deshacer."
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
            "value": "Para que tu libro lea otra vez los de origen, pulsa el botón para actualizar todo (Actualizar todo, Refresh All), arriba en ese mismo panel."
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
                        "value": "Abre viaje.xlsx, el de tu computadora. Su total es 324. Crea también un libro en blanco y guárdalo en Documentos con el nombre vacaciones."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En vacaciones.xlsx, escribe esto en la Hoja1. Para la fórmula de B2, escribe un signo igual, pasa a la ventana de viaje.xlsx, haz clic en la celda C5 de Gastos y pulsa Entrar."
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
              "descripcion": "La hoja de vacaciones.xlsx, con sus títulos en la fila 1. Lago, =[viaje.xlsx]Gastos!$C$5. Playa, 200. Total, =SUM(B2:B3).",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "viaje",
                      "resaltada": false
                    },
                    {
                      "nombre": "costó",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "lago"
                      },
                      {
                        "resaltada": false,
                        "valor": "=[viaje.xlsx]Gastos!$C$5"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "playa"
                      },
                      {
                        "resaltada": false,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "total"
                      },
                      {
                        "resaltada": false,
                        "valor": "=SUM(B2:B3)"
                      }
                    ]
                  ],
                  "nombre": "Hoja1, desde A1"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El lago muestra 324 y el total, 524. Guarda y cierra los dos libros."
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
                        "value": "En tu carpeta de documentos, haz clic derecho en viaje.xlsx, elige Cambiar nombre (Rename) y llámalo viaje-lago.xlsx. Si tu computadora no muestra el .xlsx del final, escribe solo viaje-lago. Ábrelo, escribe en C2 los 210 del recibo de la cabaña y guárdalo: su total es ahora 354. Ciérralo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre vacaciones.xlsx. Si Excel pregunta por los vínculos, pulsa el botón para actualizarlos (Actualizar, Update) o para habilitar el contenido (Habilitar contenido, Enable Content). Si después avisa de que no puede actualizar alguno, pulsa el botón para continuar (Continuar, Continue). El lago sigue en 324."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Vínculos de libro. En algunas versiones el botón tiene otro nombre (Editar vínculos, Edit Links) y abre un cuadro con las mismas opciones. En el panel, pulsa los tres puntos de viaje.xlsx y elige Cambiar origen:"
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
                "id": "excel-vinculos-de-libro",
                "nombre": "Excel · panel Vínculos de libro",
                "plantilla": "\"titulo\" \"actualizar\" \"libros\" \"menu\""
              },
              "descripcion": "El panel Vínculos de libro. Arriba está Actualizar todo. En la lista está viaje.xlsx. El menú de sus tres puntos tiene Cambiar origen, elegido y resaltado, Abrir libro y Romper vínculos.",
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Vínculos de libro"
                },
                {
                  "activa": null,
                  "area": "actualizar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Refresh all",
                  "es": "Actualizar todo",
                  "id": "actualizar-todo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Actualizar todo"
                },
                {
                  "activa": null,
                  "area": "libros",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la lista del panel",
                  "elegido": null,
                  "en": "Source workbooks",
                  "es": "Libros de origen",
                  "id": "libros",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "viaje.xlsx"
                  ]
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en los tres puntos (…) de cada libro",
                  "elegido": "Cambiar origen",
                  "en": "More options",
                  "es": "Más opciones",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Cambiar origen",
                    "Abrir libro",
                    "Romper vínculos"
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
                        "value": "Busca viaje-lago.xlsx en Documentos, elígelo y acepta. Selecciona B2."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/vinculos-externos/1",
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
              "descripcion": "El libro vacaciones.xlsx después de cambiar el origen. Lago muestra 354, playa 200 y el total es 554. B2 está seleccionada y la barra de fórmulas, resaltada, muestra la carpeta C:, Documentos, el libro viaje-lago.xlsx entre corchetes, la hoja Gastos y la celda $C$5.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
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
                        "value": "viaje"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "costó"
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
                        "value": "lago"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "354"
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
                        "value": "playa"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "554"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "B2",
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
                  "valor": "vacaciones.xlsx - Excel"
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
                  "valor": "B2"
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
                  "valor": "='C:\\Documentos\\[viaje-lago.xlsx]Gastos'!$C$5"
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
                "value": "La fórmula ya nombra viaje-lago.xlsx, y el lago vale 354. Delante lleva la carpeta, porque el libro de origen está cerrado; en tu computadora será otra más larga. Guarda vacaciones.xlsx."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El libro que cambió de nombre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En familia.xlsx, cada gasto de la casa lee la celda B1 de otro libro. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los tres gastos de familia.xlsx. Luz lee de luz.xlsx y muestra 40. Agua lee de agua.xlsx y muestra 20. Internet lee de red.xlsx y muestra 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "gasto",
                  "resaltada": false
                },
                {
                  "nombre": "lee de",
                  "resaltada": false
                },
                {
                  "nombre": "muestra",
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
                    "valor": "luz.xlsx"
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
                    "valor": "agua.xlsx"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "internet"
                  },
                  {
                    "resaltada": false,
                    "valor": "red.xlsx"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "familia.xlsx"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con familia.xlsx cerrado, pasan dos cosas. En luz.xlsx, B1 cambia a 45. Y red.xlsx pasa a llamarse internet.xlsx, y ahí B1 cambia a 35."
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
                    "value": "Abres familia.xlsx y actualizas. ¿Qué muestra cada gasto, y cuánto suman?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué arreglas, y cuánto suman después?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Quieres mandarle el libro a tu hermano para que solo vea los números. ¿Qué haces, y en qué orden?"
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
    "ensena": "mantener-vinculos-externos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mandar por correo un libro con los vínculos puestos. Una amiga abre tu vacaciones.xlsx en su computadora, permite actualizar y Excel no encuentra viaje-lago.xlsx: está en la tuya. Ella ve los últimos números y no puede ponerlos al día."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si solo necesita los números, comprueba que están al día, guarda una copia de vacaciones.xlsx y, en la copia, elige Romper vínculos. El lago pasa a ser un 354 escrito. Manda esa copia y conserva la tuya con su fórmula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/vinculos-externos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En tu cuaderno tienes: «La hora del autobús está en el cartel de la calle Sol». El cartel se muda a la calle Luna. Tú vas a la calle Sol, no lo encuentras y te quedas con la última hora que habías copiado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tu cuaderno dice que mires en la calle Sol, resaltado, y la última hora copiada es 8:15. En realidad el cartel está en la calle Luna y la hora de hoy es 8:40.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde mirar",
                  "resaltada": true
                },
                {
                  "nombre": "última hora copiada",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "calle Sol"
                  },
                  {
                    "resaltada": false,
                    "valor": "8:15"
                  }
                ]
              ],
              "nombre": "lo que dice tu cuaderno"
            },
            {
              "columnas": [
                {
                  "nombre": "dónde está",
                  "resaltada": false
                },
                {
                  "nombre": "hora de hoy",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "calle Luna"
                  },
                  {
                    "resaltada": false,
                    "valor": "8:40"
                  }
                ]
              ],
              "nombre": "la realidad"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay dos arreglos. Si vas a consultar el cartel más veces, corrige la dirección. Si no, copia la hora de hoy y tacha la dirección."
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
            "value": "A arreglar un libro que lee números de otro cuando ese otro cambia de nombre, y a cortar esa unión cuando hace falta."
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
            "value": "Llevas todos tus viajes en vacaciones.xlsx, que lee el total de viaje.xlsx con una fórmula. Un día ordenas tus carpetas y le cambias el nombre a viaje.xlsx. Después corriges la cabaña, pero vacaciones.xlsx sigue mostrando el total de antes, y ninguna celda da error."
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
            "value": "Antes de cambiar el nombre de un libro, piensa si otro lo está leyendo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/manage-workbook-links",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion",
      "analisis-de-datos/excel/referencias/entre-hojas-y-libros",
      "analisis-de-datos/excel/importacion-y-conexiones/cambiar-origen"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El lago, 364, porque lee el total del otro libro. La playa, 250. El total, 614."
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
                    "value": "La luz, 45. El agua, 20. Internet se queda en 30, porque su libro de origen ya no está con ese nombre. Suman 95."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Con Cambiar origen, internet pasa a leer internet.xlsx y muestra 35. Suman 100."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Primero, arreglar internet, para no mandar un número viejo. Después, guardar una copia. Por último, romper los vínculos en la copia y mandarla."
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
      "vínculo externo",
      "vínculos externos",
      "libro de origen",
      "libros de origen",
      "Romper vínculos"
    ],
    "titulo": "Vínculos externos"
  },
  "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv": {
    "anticipa": [
      "macro"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La aplicación de Leo también quiere la hoja Personas. ¿Cuántos archivos CSV hacen falta en total? Si después cambias la cabaña en viaje.xlsx, ¿qué pasa con ellos?"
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
                "value": "formato de archivo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (file format) es la manera de guardar lo que hay en un archivo. La extensión lo anuncia. De los que ofrece Excel, estos son los tres que más verás:"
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
                        "value": "XLSX"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ", Libro de Excel (Excel Workbook). Es el normal: guarda las hojas, las fórmulas, los colores y los gráficos."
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
                        "value": "XLSM"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ", Libro de Excel habilitado para macros (Excel Macro-Enabled Workbook). Guarda lo mismo y, además, las macros: programas escritos dentro del libro, que hacen pasos por ti. Son el tema del grupo siguiente."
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
                        "value": "CSV"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ". Guarda texto. De todo el libro conserva una sola hoja, la que está a la vista, con los valores tal como se ven."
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
          "descripcion": "XLSX conserva varias hojas, fórmulas y colores, pero no macros. XLSM conserva las cuatro cosas. CSV no conserva ninguna de las cuatro.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué",
                  "resaltada": false
                },
                {
                  "nombre": "XLSX",
                  "resaltada": false
                },
                {
                  "nombre": "XLSM",
                  "resaltada": false
                },
                {
                  "nombre": "CSV",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "varias hojas"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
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
                    "valor": "fórmulas"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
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
                    "valor": "colores"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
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
                    "valor": "macros"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "qué conserva cada uno"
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
            "datos": [
              {
                "type": "text",
                "value": "Exportar es guardar unos datos en otro formato para que los use otra aplicación."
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
                        "value": "Abre viaje.xlsx. Con el signo más que está junto a las pestañas, añade una hoja y llámala Personas. Escribe esta tabla empezando en A1. La diferencia es lo que cada quien pagó menos lo que le toca."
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
              "descripcion": "La tabla de la hoja Personas, con sus títulos en la fila 1. Ana, =Gastos!C2 y =B2-Gastos!C7. Leo, =Gastos!C3 y =B3-Gastos!C7. Eva, =Gastos!C4 y =B4-Gastos!C7.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "persona",
                      "resaltada": false
                    },
                    {
                      "nombre": "pagó",
                      "resaltada": false
                    },
                    {
                      "nombre": "diferencia",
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
                        "valor": "=Gastos!C2"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B2-Gastos!C7"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": false,
                        "valor": "=Gastos!C3"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B3-Gastos!C7"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      },
                      {
                        "resaltada": false,
                        "valor": "=Gastos!C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B4-Gastos!C7"
                      }
                    ]
                  ],
                  "nombre": "Personas"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La columna diferencia muestra 72, -48 y -24. Ana pagó 72 de más, y los otros dos se los deben. Guarda el libro."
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
                        "value": "Vuelve a la hoja Gastos. El CSV guarda la hoja que tienes a la vista."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Archivo > Guardar como y busca Documentos. Escribe el nombre gastos, elige el tipo CSV UTF-8 (delimitado por comas) y guarda:"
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
                "id": "excel-guardar-como",
                "nombre": "Excel · Guardar como",
                "plantilla": "\"titulo\" \"carpeta\" \"nueva\" \"nombre\" \"tipo\" \"botones\""
              },
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo es gastos y el tipo es CSV UTF-8 (delimitado por comas). El nombre y el tipo están resaltados.",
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
                  "resaltada": false,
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
                  "valor": "gastos"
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
                        "value": "Si Excel avisa de que solo se guarda la hoja que tienes a la vista, acepta. Si sale una barra que avisa de que se pueden perder datos, déjala ahí: es justo lo que quieres ver."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pantalla todavía ves las dos hojas y las fórmulas, pero en el archivo no están. Cierra el libro. Si pregunta si quieres guardar los cambios, pulsa el botón para no guardarlos (No guardar, Don't Save). El CSV ya está guardado."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre tu carpeta de documentos en la computadora y haz doble clic en gastos.csv. En Excel, selecciona C5."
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
        "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv/1",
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
              "descripcion": "El archivo gastos.csv abierto en Excel. Tiene una sola hoja, llamada gastos. Se ven los tres gastos, el total 324, las 3 personas y 108 para cada uno. C5 está seleccionada y la barra de fórmulas, resaltada, muestra 324, sin fórmula.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "gastos",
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
                        "value": "gasto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "pagó"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "cabaña"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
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
                        "value": "gasolina"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "comida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "84"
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
                        "value": "total"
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
                        "selected": true,
                        "tabla": null,
                        "value": "324"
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
                        "value": "personas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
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
                        "value": "cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "108"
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
                  "valor": "gastos.csv - Excel"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "324"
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "gastos",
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "gastos"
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
                "value": "Los números son los mismos, pero la hoja Personas no está, y en C5 hay un 324 escrito, sin fórmula. Esto es lo que recibe la aplicación de Leo:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "gasto,pagó,importe\ncabaña,Ana,180\ngasolina,Leo,60\ncomida,Eva,84\ntotal,,324\npersonas,,3\ncada uno,,108",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En los países que escriben los decimales con coma verás punto y coma entre los datos, como en «Archivos CSV y delimitadores»."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra gastos.csv sin guardar y abre viaje.xlsx. Ahí siguen las dos hojas, con sus fórmulas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Exportar los gastos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La dueña de una tienda lleva tienda.xlsx, con tres hojas: enero, febrero y marzo. Cada hoja tiene una fila de títulos, 10 ventas y una fila de total con una fórmula. Tiene a la vista la hoja febrero y la guarda como CSV. Contesta en papel."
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
                    "value": "¿De qué mes es el CSV, y cuántas filas tiene?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El total de febrero era 200. La dueña abre el CSV y cambia una venta de 30 a 50. ¿Qué dice ahora la fila de total? ¿Qué debería decir?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El contador pide los tres meses en CSV. ¿Qué debe hacer la dueña?"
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
    "ensena": "formato-de-archivo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seguir trabajando después de guardar como CSV. Guardas el libro como CSV, escribes una fórmula nueva, guardas otra vez y cierras. Al día siguiente lo abres, y donde estaba la fórmula hay un número escrito."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Después de guardar como CSV, el archivo que queda abierto es el CSV. La barra de título lo dice: gastos, y no viaje. Y en ese formato no cabe una fórmula, solo su resultado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Después de exportar, cierra el CSV y vuelve a abrir el libro. El CSV se manda; no se trabaja en él."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una amiga te pide tu receta de pan. Puedes prestarle el cuaderno entero o mandarle una foto de esa página. En la foto se lee la receta, pero no están las demás páginas, ni el reverso, donde hiciste las cuentas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el cuaderno, tu amiga recibe la receta, las otras páginas y el reverso con las cuentas. Con la foto, resaltada, solo recibe la receta.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué",
                  "resaltada": false
                },
                {
                  "nombre": "cuaderno",
                  "resaltada": false
                },
                {
                  "nombre": "foto",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "la receta"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "otras páginas"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "el reverso"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "lo que recibe tu amiga"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El cuaderno es tu libro. Un CSV es la foto: sirve para que otro lea esos datos. Las fórmulas son las cuentas del reverso: en el CSV va el resultado, no cómo salió."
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
            "value": "A elegir con qué formato guardar un libro sin perder hojas ni fórmulas."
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
            "value": "Leo quiere pasar los gastos a la aplicación donde lleva sus cuentas. Esa aplicación no abre libros de Excel: solo acepta CSV. Ana guarda viaje.xlsx como CSV, se lo manda y sigue trabajando en lo que quedó abierto. Al día siguiente, las fórmulas ya no están."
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
            "value": "Antes de guardar, mira en la barra de título en qué archivo estás escribiendo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/excel-formatting-and-features-that-are-not-transferred-to-other-file-formats",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion",
      "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos, uno por hoja. Para el segundo hay que tener a la vista Personas al guardar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No cambian: tienen los números del momento en que los guardaste. Hay que volver a exportarlos."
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
                    "value": "De febrero, la hoja que estaba a la vista. Tiene 12 filas: los títulos, las 10 ventas y el total."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sigue diciendo 200, porque es un número escrito. Debería decir 220."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Abrir tienda.xlsx, el libro con las tres hojas y las fórmulas, y guardar un CSV por cada mes, cada uno con otro nombre."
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
      "formato de archivo",
      "formatos de archivo",
      "XLSX",
      "XLSM"
    ],
    "titulo": "XLSX, XLSM y CSV"
  }
};
