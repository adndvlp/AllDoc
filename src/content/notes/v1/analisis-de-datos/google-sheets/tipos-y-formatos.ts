// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional": {
    "anticipa": [
      "funcion"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un archivo que sigue a Estados Unidos muestra 7/2/2026. ¿Qué día es? ¿Cómo se vería ese mismo día en un archivo que sigue a España?"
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
            "value": " (Locale) es el país que sigue un archivo de Google Sheets. Según la ayuda de Google, decide los formatos de moneda, fecha y número que el archivo usa si no eliges otros, y el signo que separa los decimales. Vale para todo el archivo y para todas las personas que lo abren. No cambia el idioma de los menús."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el mismo lugar está la zona horaria (Time zone), que usan las fórmulas que preguntan qué hora es."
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
                "value": "En este curso los decimales llevan punto, y los datos dentro de los paréntesis de una fórmula se separan con comas. Así funciona un archivo que sigue a Estados Unidos. Pon igual Papelería, y verás en ella lo mismo que en los dibujos:"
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
                        "value": "Abre el menú Archivo (File) y elige Configuración (Settings)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Configuración regional (Locale), elige Estados Unidos (United States)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Zona horaria (Time zone), elige la de tu ciudad."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Si aparece la casilla Usar siempre nombres de funciones en inglés, déjala marcada: el curso los escribe así."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en Guardar configuración (Save settings)."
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
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr)",
                "id": "google-sheets-configuracion",
                "nombre": "Google Sheets · Configuración",
                "plantilla": "\"titulo\" \"regional\" \"horaria\" \"idioma\" \"botones\""
              },
              "descripcion": "El cuadro Configuración de Google Sheets, en su parte General. La configuración regional es Estados Unidos y la zona horaria, Ciudad de México. Debajo está marcada la casilla de usar siempre nombres de funciones en inglés.",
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
                  "valor": "Configuración · General"
                },
                {
                  "activa": null,
                  "area": "regional",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Locale",
                  "es": "Configuración regional",
                  "id": "configuracion-regional",
                  "prefijo": "Configuración regional:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Estados Unidos ▾"
                },
                {
                  "activa": null,
                  "area": "horaria",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la configuración regional",
                  "elegido": null,
                  "en": "Time zone",
                  "es": "Zona horaria",
                  "id": "zona-horaria",
                  "prefijo": "Zona horaria:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "(GMT-06:00) Ciudad de México ▾"
                },
                {
                  "activa": null,
                  "area": "idioma",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la zona horaria",
                  "elegido": null,
                  "en": "Display language",
                  "es": "Idioma de visualización",
                  "id": "idioma-de-visualizacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Usar siempre nombres de funciones en inglés"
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
                    "Cancelar",
                    "Guardar configuración"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Pedidos de Papelería. B2, con el formato Fecha, se ve ahora como 1/5/2026, con el mes primero. B3 sigue como la escribiste, 2026-01-10.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Pedidos",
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
                        "value": "pedido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "fecha"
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
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "1/5/2026"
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
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-10"
                      }
                    ],
                    "fija": false,
                    "number": 3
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "1/5/2026"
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
                  "activa": "Pedidos",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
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
                "value": "Papelería ya acepta 0.5, y las fórmulas del curso funcionan tal como están escritas. En Pedidos, la celda con el formato Fecha muestra primero el mes: 1/5/2026 es el 5 de enero. Tus otros archivos no cambian. Para volver a tu país, repite los pasos y elígelo en la lista."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Configurar los ejemplos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te comparten un archivo que sigue a España. Tienes que escribir mil quinientos con cincuenta centavos y el 7 de agosto de 2026. ¿Cómo los escribes? ¿Y en uno que sigue a Estados Unidos?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una tabla por completar, con el importe y la fecha en las filas y un archivo de España y otro de Estados Unidos en las columnas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dato",
                  "resaltada": false
                },
                {
                  "nombre": "España",
                  "resaltada": false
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
                    "valor": "importe"
                  },
                  {
                    "resaltada": false,
                    "valor": "¿?"
                  },
                  {
                    "resaltada": false,
                    "valor": "¿?"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "7 de agosto"
                  },
                  {
                    "resaltada": false,
                    "valor": "¿?"
                  },
                  {
                    "resaltada": false,
                    "valor": "¿?"
                  }
                ]
              ],
              "nombre": "qué escribes en cada archivo"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "configuracion-regional",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar la configuración regional para que los menús salgan en español. Guardas y los menús siguen en inglés, porque el archivo solo cambia sus números, fechas y monedas. El idioma de los menús se elige en tu cuenta de Google."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los países escriben los números y las fechas con reglas distintas, igual que en unos se conduce por la derecha y en otros por la izquierda. Ninguna es mejor; lo peligroso es mezclarlas. La configuración regional le dice al archivo cuál seguir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Estados Unidos, la mitad se escribe 0.5, diez mil es 10,000 y el 4 de marzo es 3/4/2026, con el mes primero. En España se escriben 0,5, 10.000 y 4/3/2026, con el día primero.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dato",
                  "resaltada": false
                },
                {
                  "nombre": "EE. UU.",
                  "resaltada": false
                },
                {
                  "nombre": "España",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "medio"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.5"
                  },
                  {
                    "resaltada": false,
                    "valor": "0,5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "diez mil"
                  },
                  {
                    "resaltada": false,
                    "valor": "10,000"
                  },
                  {
                    "resaltada": false,
                    "valor": "10.000"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4 de marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "3/4/2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "4/3/2026"
                  }
                ]
              ],
              "nombre": "el mismo dato en dos países"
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
            "value": "Si prefieres que tu archivo siga con coma decimal, cambia dos cosas al copiar las fórmulas del curso: el punto de los decimales por una coma, y cada coma dentro de los paréntesis por punto y coma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En el curso escribes =B2*0.5; con coma decimal, =B2*0,5. La función DATE, que arma una fecha con el año, el mes y el día, pasa de =DATE(2026,9,2) a =DATE(2026;9;2).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "en el curso",
                  "resaltada": false
                },
                {
                  "nombre": "con coma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "=B2*0.5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*0,5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "=DATE(2026,9,2)"
                  },
                  {
                    "resaltada": false,
                    "valor": "=DATE(2026;9;2)"
                  }
                ]
              ],
              "nombre": "la misma fórmula"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "DATE"
          },
          {
            "type": "text",
            "value": " (fecha) arma una fecha con el año, el mes y el día. La usarás más adelante."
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
            "value": "A elegir con las reglas de qué país escribe un archivo los números, las fechas y las monedas."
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
            "value": "Copias de este curso una fórmula con 0.5 y en tu archivo da error. A una amiga de otro país le funciona. Tampoco leen igual 3/4/2026: para una de las dos es abril y para la otra, marzo."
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
            "value": "Antes de escribir una fecha en un archivo ajeno, mira qué país sigue."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Año, mes y día, como 2026-03-04, no se presta a confusión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/58515?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es el 2 de julio de 2026: primero va el mes. En el de España se vería 2/7/2026."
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
            "value": "En el de España: 1500,50 y 7/8/2026. En el de Estados Unidos: 1500.50 y 8/7/2026. En los dos sirve también 2026-08-07."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "configuración regional"
    ],
    "titulo": "Configuración regional"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/definicion": {
    "anticipa": [
      "comparacion",
      "prueba-de-tipo"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A1 dice con tarjeta. ¿Qué tipo de dato guarda? ¿Qué respondería "
          },
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(A1)"
          },
          {
            "type": "text",
            "value": "?"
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
                "value": "tipo de dato"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la clase de valor que guarda una celda. En Google Sheets, los más comunes son el número y el texto. También hay otros, como las respuestas verdadero (TRUE) y falso (FALSE). El tipo decide qué puede hacer una fórmula con el valor: un número se multiplica; una palabra, no. Cambiar el formato no cambia el tipo."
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
                "value": "La papelería recibió 8 encargos y ya entregó 6. Quieres ver esa parte como porcentaje y saber si después podrás calcular con ella. Sigues en la hoja Resumen, de la ficha anterior."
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
                        "value": "En A2 escribe entregados."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En B2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=6/8"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. La barra (/) divide. B2 muestra 0.75. Si ves 75.00%, ya tiene el formato: salta el paso 3."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en B2 y elige Formato > Número > Porcentaje: abres el menú Formato, pasas por Número y eliges Porcentaje."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En C2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=ISNUMBER(B2)"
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
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": [
              {
                "type": "inlineCode",
                "value": "ISNUMBER"
              },
              {
                "type": "text",
                "value": " (es número) mira la celda que va entre los paréntesis y responde si guarda un número. Se escribe en inglés, tal cual."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/definicion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Resumen después de pulsar Entrar y volver a C2. B2 se ve como 75.00%. C2 muestra TRUE y la barra de fórmulas, =ISNUMBER(B2).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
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
                        "value": "con tarjeta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "25.00%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "value": "entregados"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "75.00%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  }
                ],
                "selection": "C2",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=ISNUMBER(B2)"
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
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
                    "Resumen"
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
                "value": "TRUE significa verdadero: B2 se ve 75.00%, pero guarda un número, 0.75, y puedes calcular con él. En tu archivo quizá esté en español (VERDADERO)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mostrar una parte como porcentaje"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La hoja Entregas anota paquetes. ¿Qué tipo de dato guardan B2, B3 y C2? De "
          },
          {
            "type": "inlineCode",
            "value": "=B2*2"
          },
          {
            "type": "text",
            "value": ", "
          },
          {
            "type": "inlineCode",
            "value": "=B3*2"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "=C2*2"
          },
          {
            "type": "text",
            "value": ", ¿cuál falla y cómo lo arreglas? ¿Qué dan las otras dos?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Entregas del archivo Reparto. El paquete A pesa 3 kg y cuesta $40.00. El paquete B dice 5 en la columna peso y cuesta $55.00.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Entregas",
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
                    "value": "paquete"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "peso"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "costo"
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
                    "value": "A"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": true,
                    "tabla": null,
                    "value": "3 kg"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "$40.00"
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
                    "value": "B"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "$55.00"
                  }
                ],
                "fija": false,
                "number": 3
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Reparto"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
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
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "3 kg"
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
              "activa": "Entregas",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Entregas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "tipo-de-dato",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la unidad junto al número. Si B3 dice 25 pesos y en C3 escribes "
          },
          {
            "type": "inlineCode",
            "value": "=B3*2"
          },
          {
            "type": "text",
            "value": ", C3 muestra #VALUE!:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Resumen. En la fila 3, B3 dice 25 pesos y C3, que contiene =B3*2, muestra #VALUE!",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Resumen",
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
                    "value": "con tarjeta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "25.00%"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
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
                    "value": "entregados"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "75.00%"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "TRUE"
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
                    "value": "envío"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "25 pesos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": true,
                    "tabla": null,
                    "value": "#VALUE!"
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "C3",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Papelería"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C3"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "#VALUE!"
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
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "…",
                "Resumen"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": " avisa de que la fórmula recibió un tipo de dato que no le sirve. Aquí es un texto, porque lleva una palabra. Escribe solo 25 en B3 y dale el formato Moneda: C3 pasa a valer 50."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en un frasco de cocina. El formato es su etiqueta y el tipo es lo que hay dentro: sal o azúcar. Puedes cambiar la etiqueta las veces que quieras, y el contenido sigue siendo el mismo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La celda que se ve $60.00 guarda 60 y la que se ve 75% guarda 0.75. Las dos son números. La que se ve 25 pesos guarda exactamente eso, un texto, y va resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "se ve",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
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
                    "valor": "$60.00"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  },
                  {
                    "resaltada": false,
                    "valor": "número"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "75%"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.75"
                  },
                  {
                    "resaltada": false,
                    "valor": "número"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "25 pesos"
                  },
                  {
                    "resaltada": true,
                    "valor": "25 pesos"
                  },
                  {
                    "resaltada": true,
                    "valor": "texto"
                  }
                ]
              ],
              "nombre": "tres celdas"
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
            "value": "A distinguir lo que guarda una celda de cómo se ve, para saber si puedes calcular con ella."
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
            "value": "En una lista ves $60.00, 75% y 25 pesos. Con dos de esas celdas puedes hacer cuentas; con la otra, la cuenta falla. Mirarlas no basta para saber cuál es."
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
            "value": "Antes de calcular con una celda, pregúntate qué guarda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las palabras van en el título de la columna; en la celda, solo el número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3267375?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un texto. Respondería falso (FALSE), porque son palabras y no un número."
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
            "value": "B2 guarda un texto, por la palabra kg. B3 guarda un número, y C2 también: 40, con el formato Moneda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Falla "
          },
          {
            "type": "inlineCode",
            "value": "=B2*2"
          },
          {
            "type": "text",
            "value": ", con "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ". Se arregla escribiendo 3 en B2 y cambiando el título de la columna a peso en kg. Las otras dos dan 10 y 80."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "tipo de dato",
      "tipos de datos"
    ],
    "titulo": "Tipos y formatos"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero": {
    "anticipa": [
      "configuracion-regional"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el 5 de enero de 2026 es el 46027, ¿qué número es el 6 de enero?"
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
            "value": "Google Sheets guarda cada fecha como un número de serie: la cantidad de días que pasaron desde el 30 de diciembre de 1899. Así puede restar fechas y ordenarlas. El formato de fecha muestra ese número como día, mes y año."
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
                        "value": "En Papelería, agrega una hoja y llámala Pedidos. En A1 escribe pedido y en B1, fecha."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la fila 2 escribe 101 y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "2026-01-05"
                      },
                      {
                        "type": "text",
                        "value": "; en la fila 3, 102 y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "2026-01-10"
                      },
                      {
                        "type": "text",
                        "value": ". Son el 5 y el 10 de enero: primero el año, después el mes y al final el día. Google Sheets las reconoce como fechas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en B2, abre el menú Formato, pasa el mouse por Número (Number) y, en la lista que aparece, elige otra vez Número:"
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
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr)",
                "id": "google-sheets-menu",
                "nombre": "Google Sheets · menú abierto",
                "plantilla": "\"menu\" \"opcion\" \"lista\""
              },
              "descripcion": "El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida la opción que también se llama Número. Más abajo está Fecha.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": "Formato",
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "opcion",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el menú abierto",
                  "elegido": null,
                  "en": "Menu item",
                  "es": "Opción del menú",
                  "id": "opcion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Número ▸"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la opción, al pasar el mouse sobre ella",
                  "elegido": "Número",
                  "en": "Submenu",
                  "es": "Submenú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Automático",
                    "…",
                    "Número",
                    "Porcentaje",
                    "…",
                    "Moneda",
                    "…",
                    "Fecha",
                    "Hora",
                    "…"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Pedidos con B2 seleccionada. Con el formato Número, la fecha del pedido 101 se ve como 46,027.00. B3 sigue mostrando 2026-01-10.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Pedidos",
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
                        "value": "pedido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "fecha"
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
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "46,027.00"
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
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-10"
                      }
                    ],
                    "fija": false,
                    "number": 3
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "46,027.00"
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
                  "activa": "Pedidos",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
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
                "value": "B2 se ve 46,027.00, es decir, 46027: la coma separa los miles y los dos ceros son decimales. Es el número de serie del 5 de enero de 2026."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Para volver a verla como fecha, elige Formato > Número > Fecha (Date). Verás 1/5/2026 o 5/1/2026, según el país que siga tu archivo. Se explica en «Configuración regional»."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver el número de una fecha"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 101 es del 5 de enero de 2026 (46027) y el 102, del 10 de enero (46032). ¿Cuántos días los separan?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "fecha-como-numero",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ver un número como 46027 donde esperabas una fecha y creer que se perdió. La fecha sigue ahí: la celda solo perdió su formato de fecha."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La hoja numera los días uno tras otro, como las páginas de un calendario muy largo. Ese número es el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "número de serie"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " de la fecha, y el formato de fecha lo muestra como día, mes y año."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El 5 de enero de 2026 es el número 46027, el 6 de enero es el 46028 y el 10 de enero, el 46032. Un día más es un número más.",
          "operacion": "mostrar el número que guarda la hoja",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fecha",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "5 de enero de 2026"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "6 de enero de 2026"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10 de enero de 2026"
                  }
                ]
              ],
              "nombre": "cómo se ve"
            },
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
                    "valor": "46027"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "46028"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "46032"
                  }
                ]
              ],
              "nombre": "número de serie"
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
            "value": "A reconocer que una hoja guarda cada fecha como un número de días."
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
            "value": "Para saber cuántos días pasan entre dos pedidos, la hoja tiene que poder restar fechas. Solo puede hacerlo si cada fecha es un número."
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
            "value": "Detrás de cada fecha hay un número de días."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un día más es un número más, así que las fechas se pueden restar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://developers.google.com/workspace/sheets/api/guides/formats?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "46028: un día después es un número más."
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
            "value": "5 días: 46032 − 46027 = 5."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "número de serie",
      "números de serie"
    ],
    "titulo": "Fecha como número"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/fechas-y-horas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué número guarda una celda en la que escribes 3:00?"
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
            "value": "Google Sheets guarda una fecha con su hora en un solo número. La parte entera, a la izquierda del punto, cuenta los días. Los decimales son la hora, como "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "fracción de un día"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": la parte del día que ya pasó. El 1 de enero de 1900 al mediodía es 2.5: dos días desde la fecha de inicio y medio día más."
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
                "value": "¿Qué número guarda Google Sheets para las 12:00? A esa hora han pasado 12 de las 24 horas. Pruébalo en la hoja Practica de Tienda:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "=12/24",
              "exampleId": "analisis-de-datos/google-sheets/tipos-y-formatos/fechas-y-horas/1",
              "exampleTitle": "Medir una parte del día",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/fechas-y-horas/1",
        "resultado": [
          {
            "datos": {
              "code": "0.5",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Practica del archivo Tienda. A1 contiene =12/24 y muestra 0.5.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Practica",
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
                        "value": "0.5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Tienda"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=12/24"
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
                  "activa": "Practica",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Ventas",
                    "Clientes",
                    "Productos",
                    "Practica"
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
                "value": "La barra (/) divide: 12 entre 24 es 0.5. Las 12:00 son medio día. Una hora sola es 1 ÷ 24, un número muy chico."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Medir una parte del día"
      },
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
                        "value": "En Papelería, agrega una hoja y llámala Turnos. Escribe los títulos persona, entrada y salida en la fila 1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la fila 2 escribe Eva, 12:00 y 18:00."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Selecciona B2:C2 y elige Formato > Número > Número (Number):"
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
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr)",
                "id": "google-sheets-menu",
                "nombre": "Google Sheets · menú abierto",
                "plantilla": "\"menu\" \"opcion\" \"lista\""
              },
              "descripcion": "El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida la opción que también se llama Número. Más abajo están Fecha y Hora.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": "Formato",
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "opcion",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el menú abierto",
                  "elegido": null,
                  "en": "Menu item",
                  "es": "Opción del menú",
                  "id": "opcion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Número ▸"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la opción, al pasar el mouse sobre ella",
                  "elegido": "Número",
                  "en": "Submenu",
                  "es": "Submenú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Automático",
                    "…",
                    "Número",
                    "Porcentaje",
                    "…",
                    "Moneda",
                    "…",
                    "Fecha",
                    "Hora",
                    "…"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/fechas-y-horas/2",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Turnos con B2:C2 seleccionado. Con el formato Número, la entrada de Eva se ve como 0.50 y la salida, como 0.75.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Turnos",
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
                        "value": "persona"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "entrada"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "salida"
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
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "0.50"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": null,
                        "value": "0.75"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  }
                ],
                "selection": "B2:C2",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B2:C2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "0.50"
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
                  "activa": "Turnos",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
                    "Turnos"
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
                "value": "La entrada es 0.5, como calculaste, y la salida, 18 ÷ 24 = 0.75. Para volver a verlas como horas, elige la opción Hora (Time) de la misma lista."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver el número de una hora"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un auto entró al estacionamiento a las 8:00 y salió a las 20:00. Cada hora cuesta 15. ¿Qué número da "
          },
          {
            "type": "inlineCode",
            "value": "=C2-B2"
          },
          {
            "type": "text",
            "value": "? ¿Cuántas horas son? ¿Qué escribes en D2 para saber cuánto paga, y cuánto es?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Entradas del archivo Estacionamiento. El auto ABC-12 entró a las 8:00 y salió a las 20:00. La celda a pagar, D2, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Entradas",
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
                    "value": "auto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "entrada"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "salida"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "a pagar"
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
                    "value": "ABC-12"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "8:00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "20:00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 2
              }
            ],
            "selection": "D2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Estacionamiento"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "D2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": ""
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
              "activa": "Entradas",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Entradas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "fraccion-de-dia",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Multiplicar horas por un precio como si fueran cantidades. En D2 de Turnos, "
          },
          {
            "type": "inlineCode",
            "value": "=(C2-B2)*40"
          },
          {
            "type": "text",
            "value": " vale 10 y no 240: la resta da 0.25, un cuarto de día, y no 6 horas. Los paréntesis hacen que la resta vaya primero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pasa los días a horas multiplicando también por 24: "
          },
          {
            "type": "inlineCode",
            "value": "=(C2-B2)*24*40"
          },
          {
            "type": "text",
            "value": " vale 240. Si D2 se ve como una hora, elige Formato > Número > Número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/fechas-y-horas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si un día entero vale 1, medio día vale 0.5 y un cuarto de día, 0.25. Las horas son porciones de ese 1, como las de una pizza."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "A las 6:00 ha pasado un cuarto del día, 0.25. A las 12:00, la mitad, 0.5. A las 18:00, tres cuartos, 0.75.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "hora",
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
                    "valor": "6:00"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "12:00"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "18:00"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.75"
                  }
                ]
              ],
              "nombre": "qué parte del día ha pasado"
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
            "value": "A saber qué número guarda una hora, para calcular con ella sin sorpresas."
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
            "value": "Eva entra a las 12:00, sale a las 18:00 y cobra 40 por hora. Son 240. Pero si multiplicas en la hoja la resta de las dos horas por 40, el resultado es 10."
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
            "value": "Si una cuenta con horas da un número demasiado chico, seguramente está en días."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Medianoche es 0 y mediodía, 0.5."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://developers.google.com/workspace/sheets/api/guides/formats?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/formato-de-numero",
      "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "0.125, porque 3 ÷ 24 = 0.125. Con el formato Número verías 0.13, por los dos decimales."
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
            "value": "Da 0.5, medio día: son 12 horas. En D2 va "
          },
          {
            "type": "inlineCode",
            "value": "=(C2-B2)*24*15"
          },
          {
            "type": "text",
            "value": ", y paga 180."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "fracción de día",
      "fracción de un día",
      "fracción del día"
    ],
    "titulo": "Fechas y horas"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/formato-de-numero": {
    "anticipa": [
      "configuracion-regional"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda guarda 2.5 y su formato no muestra decimales, así que se ve 3. ¿Qué valor usa la hoja para calcular?"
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
            "value": "En Google Sheets, un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "formato de número"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " decide cómo se muestra el número de una celda: con el símbolo de una moneda, con más o menos decimales, como porcentaje. No cambia el número guardado, que es el que usan las fórmulas. Los formatos están en el menú Formato (Format), dentro de Número (Number)."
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
                "value": "En la hoja Compra de Papelería, los importes son 75, 60 y 36. Quieres que se vea que son dinero. Si no tienes ese archivo, créalo con los pasos de «Autorrelleno»; tus importes serán 60, 50 y 32."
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
                        "value": "Selecciona D2:D4: haz clic en el centro de D2, no sueltes el botón del mouse y baja hasta D4."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre el menú Formato (Format), pasa el mouse por Número (Number) y elige Moneda (Currency):"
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
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr)",
                "id": "google-sheets-menu",
                "nombre": "Google Sheets · menú abierto",
                "plantilla": "\"menu\" \"opcion\" \"lista\""
              },
              "descripcion": "El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida Moneda. Los puntos suspensivos ocupan el lugar de otras opciones.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": "Formato",
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "opcion",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el menú abierto",
                  "elegido": null,
                  "en": "Menu item",
                  "es": "Opción del menú",
                  "id": "opcion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Número ▸"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la opción, al pasar el mouse sobre ella",
                  "elegido": "Moneda",
                  "en": "Submenu",
                  "es": "Submenú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Automático",
                    "…",
                    "Número",
                    "Porcentaje",
                    "…",
                    "Moneda",
                    "…",
                    "Fecha",
                    "Hora",
                    "…"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/formato-de-numero/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Compra con D2:D4 seleccionado. Los importes se ven como $75.00, $60.00 y $36.00. La barra de fórmulas muestra =B2*C2, la fórmula de D2.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Compra",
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
                        "value": "nombre"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cantidad"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "25"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": true,
                        "tabla": null,
                        "value": "$75.00"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": true,
                        "tabla": null,
                        "value": "$60.00"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "9"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": true,
                        "tabla": null,
                        "value": "$36.00"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "D2:D4",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "D2:D4"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=B2*C2"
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
                  "activa": "Compra",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026",
                    "…"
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
                "value": "Los importes se leen como dinero y la fórmula de D2 sigue igual. Si eliges Automático (Automatic) en la misma lista, vuelves a ver 75, 60 y 36."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El símbolo depende del país que siga tu archivo: quizá veas otro, como € o S/. Se explica en «Configuración regional»."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mostrar moneda"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Precios 2026, B2:B4 muestra 25, 6 y 9. Les das el formato Moneda. ¿Cómo se ven? ¿Cambian los importes de la hoja Compra?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Precios 2026 con B2:B4 seleccionado. Los precios son 25, 6 y 9.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Precios 2026",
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
                    "value": "producto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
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
                    "value": "Regla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": true,
                    "tabla": null,
                    "value": "25"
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
                    "value": "Lápiz"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": true,
                    "tabla": null,
                    "value": "6"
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
                    "value": "Goma"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": true,
                    "tabla": null,
                    "value": "9"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "B2:B4",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Papelería"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "B2:B4"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "25"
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
              "activa": "Precios 2026",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Compra",
                "Precios 2026",
                "…"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "formato-de-numero",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si dos celdas guardan 0.4 y se muestran sin decimales, ambas parecen contener cero. Su suma es 0.8 y aparece como 1. Para entender de dónde sale ese 1, vuelve a mostrar un decimal. Más adelante usarás una fórmula para cambiar también la cantidad que entra en el cálculo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/formato-de-numero",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda guarda un valor, y el formato de número decide cómo se muestra. Es como escribir una cantidad con o sin el signo de pesos: la cantidad es la misma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los precios guardados son 100, 300 y 50. Con el formato Moneda se ven como $100.00, $300.00 y $50.00. El valor guardado no cambia.",
          "operacion": "aplicar el formato Moneda",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "precio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "valor guardado"
            },
            {
              "columnas": [
                {
                  "nombre": "precio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "$100.00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "$300.00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "$50.00"
                  }
                ]
              ],
              "nombre": "cómo se ve"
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
            "value": "A cambiar cómo se ve un número sin cambiar el número."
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
            "value": "En una lista de precios, 100 no dice si son pesos ni cuántos centavos. Quieres que se lea $100.00, pero que la hoja siga calculando con 100."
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
            "value": "El formato cambia la apariencia; lo guardado sigue igual."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que se ve puede tener menos decimales que lo que se guarda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/56470?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "2.5. El formato solo cambia lo que ves."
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
            "value": "Se ven $25.00, $6.00 y $9.00. Los importes no cambian: las fórmulas siguen leyendo 25, 6 y 9. Los precios de Compra quizá se vean también con $, porque una fórmula puede tomar el formato de la celda que lee."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "formato de número",
      "formatos de número"
    ],
    "titulo": "Formato de número"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/moneda-y-decimales": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la flecha eliges mostrar el peso mexicano sin decimales. ¿Qué número se ve en B2 y qué número guarda?"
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
                "value": "Moneda personalizada"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Custom currency) es una opción de Formato > Número. Abre un cuadro donde buscas una moneda y eliges cómo se muestra, por ejemplo con decimales o sin ellos. Como todo formato de número, cambia solo lo que se ve: no convierte una moneda en otra."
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
                        "value": "En Papelería, agrega una hoja y llámala Cobros. Escribe esta tabla empezando en A1:"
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Cobros antes de dar formato. La Escuela pagó 2000.5 y el Turista, 80. Está seleccionada B2.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Cobros",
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
                        "value": "cliente"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cobro"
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
                        "value": "Escuela"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "2000.5"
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
                        "value": "Turista"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "80"
                      }
                    ],
                    "fija": false,
                    "number": 3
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "2000.5"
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
                  "activa": "Cobros",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
                    "Cobros"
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
                        "value": "Haz clic en B2 y elige Formato > Número > Moneda personalizada."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el cuadro que se abre, escribe peso mexicano (Mexican Peso, si tu Google Sheets está en inglés). Elige esa moneda en la lista y haz clic en Aplicar (Apply):"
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
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr) auto",
                "id": "google-sheets-monedas",
                "nombre": "Google Sheets · Monedas personalizadas",
                "plantilla": "\"titulo titulo\" \"moneda botones\" \"lista lista\""
              },
              "descripcion": "El cuadro Monedas personalizadas de Google Sheets. En el cuadro de texto dice peso mexicano. Debajo, en la lista, está elegido el Peso mexicano. A la derecha del texto hay una flecha, y al lado, el botón Aplicar.",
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
                  "valor": "Monedas personalizadas"
                },
                {
                  "activa": null,
                  "area": "moneda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "el cuadro de texto",
                  "elegido": null,
                  "en": "Currency",
                  "es": "Moneda",
                  "id": "moneda",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "peso mexicano ▾"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al cuadro de texto",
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
                    "Aplicar"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del cuadro de texto",
                  "elegido": "Peso mexicano",
                  "en": "Currency list",
                  "es": "Lista de monedas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Peso mexicano"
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
                "value": "La flecha de la derecha del cuadro de texto (▾) abre las opciones de la moneda. Ahí eliges si se ven los decimales."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/moneda-y-decimales/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Cobros después de aplicar el peso mexicano a B2. La celda se ve como MXN 2,000.50. B3 sigue mostrando 80.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Cobros",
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
                        "value": "cliente"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cobro"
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
                        "value": "Escuela"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "MXN 2,000.50"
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
                        "value": "Turista"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "80"
                      }
                    ],
                    "fija": false,
                    "number": 3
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "MXN 2,000.50"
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
                  "activa": "Cobros",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
                    "Cobros"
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
                "value": "B2 se ve como un importe en pesos mexicanos. En tu hoja el símbolo puede ser otro, como $. La coma separa los miles y el punto, los centavos. La celda sigue guardando 2000.5."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Repite los pasos en B3 con el dólar estadounidense, y ya nadie confundirá los dos cobros."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mostrar un ingreso en pesos mexicanos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un dólar cuesta 20 pesos, y ese valor está en E1. Un hotel cobra en pesos y quiere ver los importes en dólares en la columna C. Alguien propone cambiar el formato de B2 y B3 a dólares. ¿Qué se vería en B2 y por qué está mal? ¿Qué escribes en C2 para arrastrarla hasta C3, y qué muestran las dos celdas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Cuentas del archivo Hotel. La noche del lunes costó 1500 pesos y la del martes, 900. La columna dólares está vacía. D1 dice un dólar y E1 contiene 20.",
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
            "pestana": "Cuentas",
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
                    "value": "noche"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "pesos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "dólares"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "un dólar"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": null,
                    "value": "20"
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
                    "value": "lunes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "1500"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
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
                    "value": "martes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "900"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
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
            "selection": "C2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Hotel"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": ""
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
              "activa": "Cuentas",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Cuentas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "moneda-personalizada",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir el dólar para convertir los pesos en dólares. B2 pasa a verse USD 2,000.50, pero nadie hizo ninguna cuenta: ahora la celda dice que la escuela pagó 2000.50 dólares. Vuelve a elegir el peso mexicano. Para convertir necesitas una fórmula que use lo que cuesta un dólar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/moneda-y-decimales",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El formato Moneda es un sello con un solo dibujo: la moneda del país que sigue tu archivo. Para las demás necesitas otro sello. Cambiar de sello no cambia el dinero: el número de la celda es el mismo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el formato Moneda, 2000.5 y 80 se ven como $2,000.50 y $80.00. Con una moneda para cada celda se ven como MXN 2,000.50, en pesos mexicanos, y USD 80.00, en dólares. Los números guardados no cambian.",
          "operacion": "elegir una moneda para cada celda",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "guarda",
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
                    "valor": "2000.5"
                  },
                  {
                    "resaltada": false,
                    "valor": "$2,000.50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "80"
                  },
                  {
                    "resaltada": false,
                    "valor": "$80.00"
                  }
                ]
              ],
              "nombre": "con el formato Moneda"
            },
            {
              "columnas": [
                {
                  "nombre": "guarda",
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
                    "valor": "2000.5"
                  },
                  {
                    "resaltada": false,
                    "valor": "MXN 2,000.50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "80"
                  },
                  {
                    "resaltada": false,
                    "valor": "USD 80.00"
                  }
                ]
              ],
              "nombre": "con una moneda para cada uno"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "MXN y USD son los códigos internacionales del peso mexicano y del dólar estadounidense."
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
            "value": "A elegir en qué moneda y con cuántos decimales se ve un importe."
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
            "value": "La papelería cobró 2000.5 pesos mexicanos a una escuela y 80 dólares a un turista. Con el formato Moneda, los dos importes llevan el mismo símbolo y se confunden."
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
            "value": "El símbolo dice qué moneda es; no cuánto vale en otra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si una hoja mezcla monedas, que cada importe lleve la suya."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/56470?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/referencias/definicion",
      "analisis-de-datos/google-sheets/referencias/absolutas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se ve 2,001, porque la mitad se redondea hacia arriba. Guarda 2000.5, y con ese número se hacen las cuentas."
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
            "value": "En B2 se vería USD 1,500.00. Está mal porque son 1500 pesos, no 1500 dólares: solo cambió el símbolo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En C2 va "
          },
          {
            "type": "inlineCode",
            "value": "=B2/$E$1"
          },
          {
            "type": "text",
            "value": ", que divide los pesos entre lo que cuesta un dólar. C2 muestra 75 y C3, 45. A esas dos celdas sí les puedes poner el formato de dólar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "moneda personalizada",
      "monedas personalizadas"
    ],
    "titulo": "Moneda y decimales"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/numeros-y-texto": {
    "anticipa": [
      "comparacion",
      "prueba-de-tipo"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En A3 escribes 007, sin apóstrofo, y en B3, "
          },
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(A3)"
          },
          {
            "type": "text",
            "value": ". ¿Qué muestra cada celda?"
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
                "value": "apóstrofo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (') al principio de una celda le dice a Google Sheets que guarde como texto todo lo que sigue. Se escribe con la misma tecla que la comilla simple de «Referencias a otra hoja». No forma parte del texto guardado y no se ve en la cuadrícula."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un número sirve para hacer cuentas. Un texto conserva todo lo que escribes, también los ceros del principio."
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
                        "value": "En Papelería, agrega una hoja y llámala Códigos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1 escribe código y en B1, ¿es número?"
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "'001"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En B2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=ISNUMBER(A2)"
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
              "start": 1
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/numeros-y-texto/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Códigos después de pulsar Entrar y volver a B2. A2 muestra 001, sin apóstrofo. B2 muestra FALSE y la barra de fórmulas, =ISNUMBER(A2).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Códigos",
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
                        "value": "código"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "¿es número?"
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
                        "value": "001"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "FALSE"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=ISNUMBER(A2)"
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
                  "activa": "Códigos",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
                    "Códigos"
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
                "value": "A2 muestra 001, sin el apóstrofo. B2 responde FALSE (falso): lo guardado es un texto, no el número 1."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Conservar un código"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una escuela anota de cada alumno su matrícula, 0420; su teléfono, 0991234567, y su nota, 8. ¿Cuáles escribes con apóstrofo? ¿Qué mostrarían esas celdas si lo olvidas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Alumnos del archivo Escuela. Los títulos son nombre, matrícula, teléfono y nota. En la fila de Leo, las otras tres celdas están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Alumnos",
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
                    "value": "nombre"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "matrícula"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "teléfono"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "nota"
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
                    "value": "Leo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 2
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Escuela"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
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
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": ""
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
              "activa": "Alumnos",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Alumnos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "apostrofo-inicial",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 001 sin apóstrofo y después elegir Formato > Número > Texto sin formato (Plain text) para recuperar los ceros. La celda sigue mostrando 1: los ceros se perdieron al pulsar Entrar. Escribe el código otra vez, ahora con el apóstrofo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/numeros-y-texto",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Google Sheets mira lo que escribes y adivina su tipo. Si solo ve cifras, supone que es una cantidad, y como cantidad 001 y 1 son lo mismo. El apóstrofo es como una nota de «frágil» en una caja: pide que la dejen tal como está."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Si escribes 001, la celda guarda el número 1. Si escribes un apóstrofo y 001, guarda el texto 001, con sus ceros.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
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
                    "valor": "001"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "número"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "'001"
                  },
                  {
                    "resaltada": false,
                    "valor": "001"
                  },
                  {
                    "resaltada": false,
                    "valor": "texto"
                  }
                ]
              ],
              "nombre": "dos formas de escribirlo"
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
            "value": "Para escribir muchos códigos seguidos, selecciona antes las celdas vacías y elige Formato > Número > Texto sin formato. Lo que escribas después en ellas se guarda tal cual, sin apóstrofo."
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
            "value": "A guardar un código como texto para que no pierda sus ceros."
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
            "value": "La papelería numera sus productos: 001, 002, 003. Escribes 001, pulsas Entrar y la celda muestra 1. Los ceros desaparecieron, y ese ya no es el código de la etiqueta."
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
            "value": "Si nunca vas a sumarlo, no es una cantidad: es un código."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los códigos postales también son textos, aunque solo tengan cifras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/other?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/referencias/otra-hoja",
      "analisis-de-datos/google-sheets/tipos-y-formatos/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A3 muestra 7 y B3, verdadero (TRUE). Google Sheets lo tomó por una cantidad y los ceros no se guardaron."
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
            "value": "La matrícula y el teléfono: "
          },
          {
            "type": "inlineCode",
            "value": "'0420"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "'0991234567"
          },
          {
            "type": "text",
            "value": ". Sin apóstrofo se verían 420 y 991234567, sin su primer cero. La nota va sin apóstrofo, porque con ella sí harás cuentas, como un promedio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "apóstrofo",
      "Texto sin formato"
    ],
    "titulo": "Números y texto"
  },
  "analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda guarda 0.08 y tiene el formato Porcentaje. ¿Cómo se ve?"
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
            "value": "En Google Sheets, el formato "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Porcentaje"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Percent) muestra el valor de una celda como una parte de 100, con el símbolo %. El valor 1 se ve como 100%. Es un formato de número, así que el valor guardado no cambia."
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
                "value": "En la papelería, 1 de cada 4 clientes paga con tarjeta: 1 ÷ 4 = 0.25."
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
                        "value": "En Papelería, agrega una hoja con el signo más y llámala Resumen."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1 escribe con tarjeta. En B1 escribe 0.25 y pulsa Entrar. Si en tu archivo los decimales llevan coma, escribe 0,25."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Vuelve a hacer clic en B1. Abre el menú Formato (Format), pasa el mouse por Número (Number) y elige Porcentaje (Percent):"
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
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr)",
                "id": "google-sheets-menu",
                "nombre": "Google Sheets · menú abierto",
                "plantilla": "\"menu\" \"opcion\" \"lista\""
              },
              "descripcion": "El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida Porcentaje.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": "Formato",
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "opcion",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el menú abierto",
                  "elegido": null,
                  "en": "Menu item",
                  "es": "Opción del menú",
                  "id": "opcion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Número ▸"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la opción, al pasar el mouse sobre ella",
                  "elegido": "Porcentaje",
                  "en": "Submenu",
                  "es": "Submenú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Automático",
                    "…",
                    "Número",
                    "Porcentaje",
                    "…",
                    "Moneda",
                    "…",
                    "Fecha",
                    "Hora",
                    "…"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Resumen de Papelería. A1 dice con tarjeta. B1, en la que escribiste 0.25 y pulsaste Entrar, se ve ahora como 25.00%.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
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
                        "value": "con tarjeta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": true,
                        "tabla": null,
                        "value": "25.00%"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "B1",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "25.00%"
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
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "…",
                    "Resumen"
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
                "value": "B1 se ve 25.00%, con dos decimales que Google Sheets agrega. Es lo mismo que 25%."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "También puedes escribir 25%, con el símbolo, en una celda vacía: Google Sheets guarda 0.25 y le pone el formato por ti."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mostrar una proporción"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cómo se ven 0.75 y 0.3 con el formato Porcentaje? ¿Qué número guardarías para ver 10%?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "porcentaje",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 25 y aplicar el formato Porcentaje esperando ver 25%: se ve 2500%, porque el formato multiplica por 100. Para ver 25% hay que guardar 0.25."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "25% significa 25 de cada 100: 25 ÷ 100 = 0.25. La hoja guarda 0.25, y el formato Porcentaje lo muestra como 25%."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los valores guardados 0.25, 0.5 y 1 se ven como 25%, 50% y 100% con el formato Porcentaje.",
          "operacion": "aplicar el formato Porcentaje",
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
                    "valor": "0.25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "0.5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "valor guardado"
            },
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
                    "valor": "25%"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "50%"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "100%"
                  }
                ]
              ],
              "nombre": "cómo se ve"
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
            "value": "A escribir un porcentaje en una hoja y a saber qué número guarda."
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
            "value": "Si 1 de cada 4 pedidos se cancela, quieres leerlo como 25%. Pero la hoja calcula con números, así que necesitas saber qué número hay detrás."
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
            "value": "Un porcentaje es una parte de 100: 25% equivale a 0.25."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El formato multiplica por 100 solo al mostrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094284?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "8%, porque 0.08 × 100 = 8."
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
            "value": "75% y 30%. Para ver 10% guardas 0.1, porque 0.1 × 100 = 10."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "formato Porcentaje"
    ],
    "titulo": "Porcentaje"
  }
};
