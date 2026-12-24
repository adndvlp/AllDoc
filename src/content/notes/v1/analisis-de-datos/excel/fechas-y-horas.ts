// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/fechas-y-horas/date-y-datevalue": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué sucede al usar 0 como día en "
          },
          {
            "type": "inlineCode",
            "value": "=DATE(2026,2,0)"
          },
          {
            "type": "text",
            "value": "? Ten en cuenta que el día 1 empieza febrero."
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
            "value": "DATE (FECHA) crea una fecha con tres argumentos numéricos. El día 0 retrocede una jornada desde el día 1 hasta el último día del mes anterior. DATEVALUE (FECHANUMERO) interpreta texto que Excel reconoce como fecha y devuelve su número de serie. El idioma y el orden habitual del día y el mes en tu equipo influyen en los textos que reconoce."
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
                        "value": "En A771 de Scratch escribe DATE con 2026 como año, 2 como mes y 1 como día. Los números van separados por comas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y selecciona A771 para comprobar la fecha."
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
              "code": "=DATE(2026,2,1)",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/date-y-datevalue/1",
              "exampleTitle": "Construir el primer día de febrero",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/date-y-datevalue/1",
        "resultado": [
          {
            "datos": {
              "code": "2/1/2026",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A771 muestra 2/1/2026. Con A771 seleccionada, la barra de fórmulas muestra =DATE(2026,2,1).",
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
                        "ref": "A771",
                        "selected": true,
                        "tabla": null,
                        "value": "2/1/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B771",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 771
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A772",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B772",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 772
                  }
                ],
                "selection": "A771",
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
                  "valor": "A771"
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
                  "valor": "=DATE(2026,2,1)"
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
                "value": "La práctica muestra primero el mes, luego el día y finalmente el año. El segundo mes y su primer día aparecen como 2/1/2026."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Construir el primer día de febrero"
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
                        "value": "En A775 de Scratch usa DATEVALUE con el texto completo 2026-02-01 entre comillas. Los guiones separan sus tres partes."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y selecciona A775."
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
              "code": "=DATEVALUE(\"2026-02-01\")",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/date-y-datevalue/2",
              "exampleTitle": "Leer el texto de una factura",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/date-y-datevalue/2",
        "resultado": [
          {
            "datos": {
              "code": "46054",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A775 muestra 46054. Con A775 seleccionada, la barra de fórmulas muestra =DATEVALUE(\"2026-02-01\").",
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
                        "ref": "A775",
                        "selected": true,
                        "tabla": null,
                        "value": "46054"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B775",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 775
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A776",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B776",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 776
                  }
                ],
                "selection": "A775",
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
                  "valor": "A775"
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
                  "valor": "=DATEVALUE(\"2026-02-01\")"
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
                "value": "La práctica presenta el número de serie 46054. Corresponde al 1 de febrero de 2026. Con "
              },
              {
                "type": "inlineCode",
                "value": "=DATE(2026,2,1)=DATEVALUE(\"2026-02-01\")"
              },
              {
                "type": "text",
                "value": " se obtiene TRUE y se comprueba que ambas formas guardan el mismo día."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer el texto de una factura"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Construye el 1 de marzo de 2026 de las dos formas. ¿Cómo compruebas la igualdad sin depender de la presentación?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "fecha-desde-texto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=DATE(2026,2,29)"
          },
          {
            "type": "text",
            "value": " da el 1 de marzo de 2026. Febrero solo tiene 28 días ese año. Para detectar un dato incorrecto revisa que el mes final coincida con el que pediste."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/date-y-datevalue",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en dos formas de pedir una cita. Puedes indicar el año, el mes y el día uno a uno o presentar una tarjeta que alguien debe interpretar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera fila, resaltada, aporta tres números. En la segunda, la práctica lee el texto como año, mes y día. Las dos entradas señalan el 1 de febrero de 2026.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "entrada",
                  "resaltada": false
                },
                {
                  "nombre": "lectura",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "2026, 2, 1"
                  },
                  {
                    "resaltada": true,
                    "valor": "1 de febrero"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2026-02-01"
                  },
                  {
                    "resaltada": false,
                    "valor": "1 de febrero"
                  }
                ]
              ],
              "nombre": "dos entradas"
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
            "value": "A distinguir una fecha creada con números de una fecha leída como texto."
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
            "value": "Una factura trae tres datos separados y otra trae todo el día escrito en una sola etiqueta. Quieres comprobar si corresponden a la misma fecha."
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
            "value": "Usa los tres componentes si ya los tienes. Cuando recibas texto, comprueba primero cómo lo lee la hoja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/datevalue-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se retrocede un día desde el 1 de febrero y se llega al 31 de enero. DATE ajusta el mes cuando el día rebasa sus límites."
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
            "value": "=DATE(2026,3,1)=DATEVALUE(\"2026-03-01\")"
          },
          {
            "type": "text",
            "value": " devuelve TRUE en la práctica porque ambos lados tienen el número de serie 46082."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "DATEVALUE",
      "FECHANUMERO",
      "fecha de texto"
    ],
    "titulo": "DATE y DATEVALUE"
  },
  "analisis-de-datos/excel/fechas-y-horas/days-y-datedif": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si las dos fechas de DAYS son idénticas, ¿cuántos días han pasado?"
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
            "value": "DAYS (DIAS) recibe la fecha final y después la inicial. DATEDIF (SIFECHA) pide primero la inicial y luego la final. Su tercer argumento "
          },
          {
            "type": "inlineCode",
            "value": "\"m\""
          },
          {
            "type": "text",
            "value": " elige meses completos y "
          },
          {
            "type": "inlineCode",
            "value": "\"d\""
          },
          {
            "type": "text",
            "value": " elige días."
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
                        "value": "En A791 y A792 de Scratch escribe una fórmula por celda. DATE recibe año, mes y día. En DAYS coloca el 5 de febrero de 2026 antes del 5 de enero del mismo año."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En DATEDIF empieza un año antes, el 5 de enero de 2025. Usa la misma fecha final y pide meses. Pulsa Entrar tras cada fórmula y vuelve a A792."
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
              "code": "=DAYS(DATE(2026,2,5),DATE(2026,1,5))\n=DATEDIF(DATE(2025,1,5),DATE(2026,2,5),\"m\")",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/days-y-datedif/1",
              "exampleTitle": "Medir días y meses transcurridos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/days-y-datedif/1",
        "resultado": [
          {
            "datos": {
              "code": "31\n13",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A791 muestra 31 y A792 muestra 13. Con A792 seleccionada, la barra de fórmulas muestra =DATEDIF(DATE(2025,1,5),DATE(2026,2,5),\"m\").",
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
                        "ref": "A791",
                        "selected": false,
                        "tabla": null,
                        "value": "31"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B791",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 791
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A792",
                        "selected": true,
                        "tabla": null,
                        "value": "13"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B792",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 792
                  }
                ],
                "selection": "A792",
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
                  "valor": "A792"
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
                  "valor": "=DATEDIF(DATE(2025,1,5),DATE(2026,2,5),\"m\")"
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
                "value": "En la primera cuenta se recorren los 31 días que separan el 5 de enero del 5 de febrero. En la segunda pasan doce meses hasta enero de 2026 y uno más hasta febrero. La práctica muestra 31 en A1 y 13 en A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Medir días y meses transcurridos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mide el tiempo del 5 de febrero al 4 de marzo de 2026 en días y en meses completos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "distancia-fechas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al invertir las fechas de la primera fórmula obtienes -31. Al pedir en DATEDIF que el inicio sea posterior al final aparece "
          },
          {
            "type": "inlineCode",
            "value": "#NUM!"
          },
          {
            "type": "text",
            "value": ", error numérico. Revisa el orden que pide cada función."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/days-y-datedif",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si empiezas el día 5, cada día 5 del mes siguiente completas otro mes. El día 4 aún te falta un día, aunque haya cambiado el nombre del mes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Del 5 de enero al 4 de febrero pasan 30 días. El día 5 resaltado se cumplen 31 días y un mes.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "hasta",
                  "resaltada": false
                },
                {
                  "nombre": "días",
                  "resaltada": false
                },
                {
                  "nombre": "meses",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "4 de febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "5 de febrero"
                  },
                  {
                    "resaltada": true,
                    "valor": "31"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "desde el 5 de enero de 2026"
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
            "value": "A contar el tiempo entre dos fechas en días o en meses completos."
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
            "value": "Para una garantía quieres saber cuántos días transcurrieron desde la compra. Para una suscripción quieres cobrar por cada mes terminado."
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
            "value": "Antes de contar fija la unidad y comprueba qué fecha debe ir primero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/days-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cero. La diferencia mide los días transcurridos y no cuenta dos veces el mismo día."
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
            "value": "=DAYS(DATE(2026,3,4),DATE(2026,2,5))"
          },
          {
            "type": "text",
            "value": " da 27. "
          },
          {
            "type": "inlineCode",
            "value": "=DATEDIF(DATE(2026,2,5),DATE(2026,3,4),\"m\")"
          },
          {
            "type": "text",
            "value": " da 0 porque falta un día para el 5 de marzo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "DAYS",
      "DIAS",
      "DATEDIF",
      "SIFECHA",
      "meses completos"
    ],
    "titulo": "DAYS y DATEDIF"
  },
  "analisis-de-datos/excel/fechas-y-horas/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fecha obtendrás al añadir 1 al resultado de la fórmula?"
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
            "value": "En una fecha de Excel la parte entera del número de serie determina el día. La parte decimal indica la hora como fracción del día. La función DATE (FECHA) construye la fecha con tres argumentos numéricos en orden de año, mes y día."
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
                        "value": "En la hoja de práctica Scratch ve a A741. Escribe la fórmula completa que aparece abajo. Dentro de DATE indica primero 2026, después 2 para febrero y al final 5 para el día."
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
              "code": "=DATE(2026,2,5)",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/definicion/1",
              "exampleTitle": "Crear la fecha de un pedido",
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
                        "type": "text",
                        "value": "Pulsa Entrar y selecciona A741. Compara la fórmula con lo que ves en la cuadrícula."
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
        "id": "analisis-de-datos/excel/fechas-y-horas/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "2/5/2026",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A741 muestra 2/5/2026. Con A741 seleccionada, la barra de fórmulas muestra =DATE(2026,2,5).",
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
                        "ref": "A741",
                        "selected": true,
                        "tabla": null,
                        "value": "2/5/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B741",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 741
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A742",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B742",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 742
                  }
                ],
                "selection": "A741",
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
                  "valor": "A741"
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
                  "valor": "=DATE(2026,2,5)"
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
                "value": "La práctica usa mes, día y año al mostrar fechas con barras. Por eso 2/5/2026 representa el 5 de febrero de 2026. La presentación de tu Excel puede variar con el idioma."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear la fecha de un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Construye el último día de enero de 2026 y avanza un día. ¿A qué fecha llegas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "fecha-calculable",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=DATE(2026,5,2)"
          },
          {
            "type": "text",
            "value": " representa el 2 de mayo. Has intercambiado el mes y el día. Identifica el mes antes de escribir el segundo argumento."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una tira de hojas de calendario. Avanzar una posición siempre suma un día, aunque termine enero y empiece febrero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En el libro de ejemplo, cada día tiene un número. El 5 de febrero de 2026, resaltado, se sitúa entre el 4 y el 6.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fecha",
                  "resaltada": false
                },
                {
                  "nombre": "número de serie",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "4 de febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "46057"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "5 de febrero"
                  },
                  {
                    "resaltada": true,
                    "valor": "46058"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "6 de febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "46059"
                  }
                ]
              ],
              "nombre": "días consecutivos"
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
            "value": "El botón de práctica usa A1 en Scratch, y A11 y A21 si hay más fórmulas. Las direcciones de los pasos dejan sitio para conservar cada ejemplo en Excel."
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
            "value": "A construir una fecha que puedas usar en una cuenta."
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
            "value": "Un pedido del 5 de febrero de 2026 se entregará al día siguiente. Quieres que Excel pase al día correcto incluso si cambia el mes."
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
            "value": "Separa el orden en que creas la fecha de la manera en que se ve en la celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/date-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El 6 de febrero de 2026. "
          },
          {
            "type": "inlineCode",
            "value": "=DATE(2026,2,5)+1"
          },
          {
            "type": "text",
            "value": " avanza un día desde el número de serie 46058 al 46059."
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
            "value": "=DATE(2026,1,31)+1"
          },
          {
            "type": "text",
            "value": " llega al 1 de febrero de 2026 porque después del día 31 termina enero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "fecha calculable",
      "fecha de Excel",
      "DATE",
      "función FECHA"
    ],
    "titulo": "Fechas y horas"
  },
  "analisis-de-datos/excel/fechas-y-horas/edate-y-eomonth": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si avanzas un mes desde el 31 de enero de 2026 con EDATE, ¿dónde terminas?"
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
            "value": "EDATE (FECHA.MES) desplaza una fecha el número de meses indicado y conserva el día si existe. Si falta, usa el último del mes de destino. EOMONTH (FIN.MES) devuelve el último día del mes elegido. Con 0 se conserva el mes y con un número negativo se retrocede."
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
                        "value": "En A781 y A782 de Scratch escribe una fórmula por celda. Crea las fechas con DATE en orden de año, mes y día."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la primera avanza un mes desde el 5 de enero. En la segunda busca el final del propio febrero con 0. Pulsa Entrar tras cada fórmula y selecciona A782."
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
              "code": "=EDATE(DATE(2026,1,5),1)\n=EOMONTH(DATE(2026,2,5),0)",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/edate-y-eomonth/1",
              "exampleTitle": "Calcular dos vencimientos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/edate-y-eomonth/1",
        "resultado": [
          {
            "datos": {
              "code": "46058\n46081",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A781 muestra 46058 y A782 muestra 46081. Con A782 seleccionada, la barra de fórmulas muestra =EOMONTH(DATE(2026,2,5),0).",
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
                        "ref": "A781",
                        "selected": false,
                        "tabla": null,
                        "value": "46058"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B781",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 781
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A782",
                        "selected": true,
                        "tabla": null,
                        "value": "46081"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B782",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 782
                  }
                ],
                "selection": "A782",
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
                  "valor": "A782"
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
                  "valor": "=EOMONTH(DATE(2026,2,5),0)"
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
                "value": "El resultado de EDATE es 46058, el 5 de febrero. EOMONTH da 46081, el 28 de febrero. La práctica muestra los números de serie en A1 y A11. En Excel puedes verlos como fechas con el formato de número Fecha."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular dos vencimientos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un informe del 5 de febrero de 2026 debe cerrar al final del mes siguiente. ¿Cómo hallas esa fecha?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "meses-calendario",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=EDATE(DATE(2026,2,5),0)"
          },
          {
            "type": "text",
            "value": " devuelve el mismo 5 de febrero. Para pedir el cierre cambia EDATE por EOMONTH y conserva el 0."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/edate-y-eomonth",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos marcas en un calendario. Una intenta conservar el número de día al pasar la página. La otra se coloca siempre en la última casilla del mes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La cuota corresponde al 5 de febrero, resaltado. El cierre es el 28. Entre los dos números de serie hay 23 días.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "número de serie",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "46058"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "28"
                  },
                  {
                    "resaltada": false,
                    "valor": "46081"
                  }
                ]
              ],
              "nombre": "febrero de 2026"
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
            "value": "A avanzar por meses y a encontrar su último día."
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
            "value": "La próxima cuota vence un mes después del 5 de enero. El informe se entrega al cierre de febrero. Necesitas las dos fechas sin contar días a mano."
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
            "value": "Elige si quieres conservar el día de partida o llegar al límite del mes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/edate-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El 28 de febrero. Al faltar el día 31, la función usa el último día que existe en febrero."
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
            "value": "=EOMONTH(DATE(2026,2,5),1)"
          },
          {
            "type": "text",
            "value": " da 46112, el 31 de marzo de 2026. El 1 avanza a marzo y la función selecciona su último día."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "EDATE",
      "FECHA.MES",
      "EOMONTH",
      "FIN.MES"
    ],
    "titulo": "EDATE y EOMONTH"
  },
  "analisis-de-datos/excel/fechas-y-horas/networkdays-y-workday": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el inicio y el final del recuento son el mismo lunes y el taller abre, ¿qué devuelve NETWORKDAYS?"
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
            "value": "NETWORKDAYS (DIAS.LAB) cuenta los días laborables del intervalo, incluidos los extremos si se trabaja en ellos. WORKDAY (DIA.LAB) parte de una fecha y avanza la cantidad de jornadas indicada. Las dos funciones omiten sábados y domingos y admiten una lista opcional de festivos."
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
                        "value": "En A801 y A802 de Scratch escribe una fórmula por celda. Con DATE crea las fechas en orden de año, mes y día. La primera fórmula abarca del lunes 5 al viernes 9 de enero."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la segunda fórmula, comienza el lunes 5 y avanza cinco jornadas. No añadas festivos. Pulsa Entrar tras cada línea y selecciona A802."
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
              "code": "=NETWORKDAYS(DATE(2026,1,5),DATE(2026,1,9))\n=WORKDAY(DATE(2026,1,5),5)",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/networkdays-y-workday/1",
              "exampleTitle": "Distinguir duración y fecha de entrega",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/networkdays-y-workday/1",
        "resultado": [
          {
            "datos": {
              "code": "5\n46034",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A801 muestra 5 y A802 muestra 46034. Con A802 seleccionada, la barra de fórmulas muestra =WORKDAY(DATE(2026,1,5),5).",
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
                        "ref": "A801",
                        "selected": false,
                        "tabla": null,
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B801",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 801
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A802",
                        "selected": true,
                        "tabla": null,
                        "value": "46034"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B802",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 802
                  }
                ],
                "selection": "A802",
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
                  "valor": "A802"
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
                  "valor": "=WORKDAY(DATE(2026,1,5),5)"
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
                "value": "Del lunes 5 al viernes 9 se cuentan cinco días de trabajo. Cinco jornadas después del lunes 5 es lunes 12 de enero de 2026, que tiene el número de serie 46034. En la web se usan A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Distinguir duración y fecha de entrega"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin festivos, ¿cuántas jornadas hay del viernes 9 al lunes 12 de enero de 2026? ¿Qué fecha está a una jornada del viernes?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "calendario-laboral",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para terminar el viernes 9 sería un error avanzar cinco días desde el lunes 5. Usa "
          },
          {
            "type": "inlineCode",
            "value": "=WORKDAY(DATE(2026,1,5),4)"
          },
          {
            "type": "text",
            "value": ". Al dar cuatro pasos llegas al viernes, número de serie 46031."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/networkdays-y-workday",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Marca solo los días en que abre el taller. Para medir la semana sí cuentas el lunes. Para avanzar desde el lunes, el primer paso te lleva al martes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Se empieza el lunes 5. De martes a viernes se avanzan cuatro jornadas. Sábado y domingo se saltan y el quinto paso llega al lunes 12 resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "trabajo",
                  "resaltada": false
                },
                {
                  "nombre": "pasos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lunes 5"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "inicio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes 6"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles 7"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jueves 8"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "viernes 9"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sábado 10"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "—"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "domingo 11"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "—"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "lunes 12"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "enero de 2026"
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
            "value": "A contar jornadas de trabajo y a calcular el día en que vence un plazo."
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
            "value": "El lunes 5 de enero se recibe un pedido. El taller trabaja de lunes a viernes. Quieres conocer los días disponibles esa semana y la fecha que queda cinco días de trabajo después de recibirlo."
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
            "value": "Distingue las casillas marcadas en el calendario de los pasos que das para llegar a otra fecha."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/networkdays-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Devuelve 1. Ese lunes sí cuenta como jornada de trabajo."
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
            "value": "=NETWORKDAYS(DATE(2026,1,9),DATE(2026,1,12))"
          },
          {
            "type": "text",
            "value": " cuenta 2, viernes y lunes. "
          },
          {
            "type": "inlineCode",
            "value": "=WORKDAY(DATE(2026,1,9),1)"
          },
          {
            "type": "text",
            "value": " devuelve 46034, lunes 12. El fin de semana queda fuera de las dos cuentas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "NETWORKDAYS",
      "DIAS.LAB",
      "WORKDAY",
      "DIA.LAB",
      "días laborables"
    ],
    "titulo": "NETWORKDAYS y WORKDAY"
  },
  "analisis-de-datos/excel/fechas-y-horas/rangos-de-fechas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si no compruebas el estado, ¿cuánto sumarías en enero?"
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
            "value": "Un intervalo de fechas queda delimitado por un comienzo y un final. Con SUMIFS pide fechas mayores o iguales al comienzo y menores que el inicio del mes siguiente. Las dos comparaciones se aplican sobre la misma columna."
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
              "descripcion": "Las fechas de order_date se leen como año, mes y día. En enero hay tres pedidos. Los dos completados, de 200 y 300, se resaltan. El de 600 dice cancelled, cancelado. En febrero hay uno de 300 con estado pending, pendiente.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "order_date",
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
                        "valor": "2026-01-05"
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
                        "valor": "2026-01-10"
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
                        "valor": "2026-01-20"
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
                        "valor": "2026-02-02"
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
                        "valor": "2026-02-05"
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
                        "valor": "2026-02-05"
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
                        "valor": "2026-02-10"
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
                        "valor": "2026-02-15"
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
                        "value": "En la hoja Sales localiza la tabla tSales. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " abarca todos sus importes. La columna status indica el estado y order_date la fecha del pedido. Busca completed (completado)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A831 de Scratch escribe primero los importes. Agrega la condición de estado y dos condiciones de fecha. El signo "
                      },
                      {
                        "type": "inlineCode",
                        "value": "&"
                      },
                      {
                        "type": "text",
                        "value": " une cada comparación con la fecha que construye DATE. Pulsa Entrar y selecciona A831."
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
              "code": "=SUMIFS(tSales[amount],tSales[status],\"completed\",tSales[order_date],\">=\"&DATE(2026,1,1),tSales[order_date],\"<\"&DATE(2026,2,1))",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/rangos-de-fechas/1",
              "exampleTitle": "Sumar las ventas de enero",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/rangos-de-fechas/1",
        "resultado": [
          {
            "datos": {
              "code": "500",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A831 muestra 500. Con A831 seleccionada, la barra de fórmulas muestra =SUMIFS(tSales[amount],tSales[status],\"completed\",tSales[order_date],\">=\"&DATE(2026,1,1),tSales[order_date],\"<\"&DATE(2026,2,1)).",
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
                        "ref": "A831",
                        "selected": true,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B831",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 831
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A832",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B832",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 832
                  }
                ],
                "selection": "A831",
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
                  "valor": "A831"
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
                  "valor": "=SUMIFS(tSales[amount],tSales[status],\"completed\",tSales[order_date],\">=\"&DATE(2026,1,1),tSales[order_date],\"<\"&DATE(2026,2,1))"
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
                "value": "Las dos primeras filas de enero aportan 200 y 300. La tercera está cancelada. El resto corresponde a febrero. El resultado de enero es 500."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar las ventas de enero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ajusta las fechas de la fórmula para sumar febrero de 2026. ¿Qué total queda después de excluir el pedido pendiente?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "intervalo-fechas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar como máximo el 31 de enero a las cero horas deja fuera esa tarde. Por ejemplo, el 31 a mediodía suma medio día a su fecha. Usa un límite estricto anterior al 1 de febrero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/rangos-de-fechas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una puerta que se abre al empezar enero y se cierra justo cuando comienza febrero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Entra todo enero, incluso la tarde del último día resaltada. El primer instante del 1 de febrero queda fuera.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "momento",
                  "resaltada": false
                },
                {
                  "nombre": "¿entra?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1 de enero"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "31 por la tarde"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1 de febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "enero de 2026"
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
            "value": "A incluir en un total todos los pedidos completados de un mes, aunque tengan hora."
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
            "value": "Quieres cerrar enero sin sumar cancelaciones ni dejar fuera compras de la última tarde del mes."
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
            "value": "Encadena meses completos haciendo coincidir el final excluido de uno con el inicio incluido del siguiente."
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
            "value": "Sumarías 1100. Se añadirían los 600 del pedido cancelado a los 500 completados."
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
            "value": "=SUMIFS(tSales[amount],tSales[status],\"completed\",tSales[order_date],\">=\"&DATE(2026,2,1),tSales[order_date],\"<\"&DATE(2026,3,1))"
          },
          {
            "type": "text",
            "value": " da 700. Aportan 300, 100, 200 y 100. Los 300 pendientes quedan fuera."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "rango de fechas",
      "rangos de fechas",
      "intervalo de fechas"
    ],
    "titulo": "Rangos de fechas"
  },
  "analisis-de-datos/excel/fechas-y-horas/time-hour-y-minute": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuánto dan HOUR y MINUTE si ambas reciben "
          },
          {
            "type": "inlineCode",
            "value": "TIME(10,30,0)"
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
            "value": "La función TIME (NSHORA) recibe tres argumentos, horas, minutos y segundos. Expresa esa hora del día como una fracción de 24 horas. HOUR (HORA) obtiene la parte de horas y MINUTE (MINUTO) la de minutos. Una hora tiene 60 minutos."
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
                        "value": "En A821 de Scratch crea la hora final con 10, 30 y 0. Resta la inicial con 9, 0 y 0. Los ceros finales significan cero segundos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Encierra la resta entre paréntesis y multiplica por 24 para pasar de días a horas. Pulsa Entrar y selecciona A821."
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
              "code": "=(TIME(10,30,0)-TIME(9,0,0))*24",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/time-hour-y-minute/1",
              "exampleTitle": "Calcular la duración de una reunión",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/time-hour-y-minute/1",
        "resultado": [
          {
            "datos": {
              "code": "1.5",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A821 muestra 1.5. Con A821 seleccionada, la barra de fórmulas muestra =(TIME(10,30,0)-TIME(9,0,0))*24.",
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
                        "ref": "A821",
                        "selected": true,
                        "tabla": null,
                        "value": "1.5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B821",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 821
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A822",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B822",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 822
                  }
                ],
                "selection": "A821",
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
                  "valor": "A821"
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
                  "valor": "=(TIME(10,30,0)-TIME(9,0,0))*24"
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
                "value": "La diferencia es 0.0625 de un día. Al multiplicarla por 24 se obtienen 1.5 horas. La parte 0.5 equivale a 30 minutos porque 0.5 por 60 es 30."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular la duración de una reunión"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una llamada del mismo día duró desde las diez y media hasta las doce y cuarto. Calcula su duración en horas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "hora-del-dia",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si omites la multiplicación por 24 obtienes 0.0625 y podrías interpretarlo como horas. Anota primero que la resta viene en días y convierte la unidad."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/time-hour-y-minute",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en un día dividido en 24 partes iguales. De las nueve a las diez consumes una parte y hasta las diez y media consumes media parte más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Entre las nueve y las diez transcurre una hora. Hasta el final resaltado pasan treinta minutos más, la mitad de otra hora.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "momento",
                  "resaltada": false
                },
                {
                  "nombre": "hora",
                  "resaltada": false
                },
                {
                  "nombre": "minuto",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "inicio"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "fin"
                  },
                  {
                    "resaltada": true,
                    "valor": "10"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "reunión"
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
            "value": "A construir una hora y convertir la diferencia entre dos momentos del mismo día en horas."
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
            "value": "Una reunión empezó a las nueve de la mañana y acabó a las diez y media. Necesitas comunicar la duración como una cantidad de horas."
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
            "value": "Resta los dos momentos con la misma unidad y después expresa la duración en la que te pidan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/time-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "HOUR devuelve 10 y MINUTE devuelve 30. Cada una extrae su parte de la hora final."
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
            "value": "=(TIME(12,15,0)-TIME(10,30,0))*24"
          },
          {
            "type": "text",
            "value": " da 1.75. Son 105 minutos, y 105 entre 60 equivale a una hora y tres cuartos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TIME",
      "NSHORA",
      "HOUR",
      "MINUTE",
      "MINUTO",
      "hora del día"
    ],
    "titulo": "TIME, HOUR y MINUTE"
  },
  "analisis-de-datos/excel/fechas-y-horas/today-y-now": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A mediodía, ¿coincidirían ambos números si quitaras INT?"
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
            "value": "TODAY (HOY) devuelve la fecha actual. NOW (AHORA) incluye también la hora. Se escriben con paréntesis vacíos. Se actualizan al recalcular la hoja, es decir, cuando Excel vuelve a obtener los resultados de las fórmulas. INT quita la fracción de día correspondiente a la hora para conservar solo la fecha."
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
                        "value": "En A751 de Scratch escribe la comparación. A la izquierda coloca la fecha de hoy. A la derecha toma el entero del instante actual. Usa los dos pares de paréntesis vacíos que se muestran."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y vuelve a A751. La fecha real depende del día del cálculo."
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
              "code": "=TODAY()=INT(NOW())",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/today-y-now/1",
              "exampleTitle": "Comprobar la fecha del reloj",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/today-y-now/1",
        "resultado": [
          {
            "datos": {
              "code": "TRUE",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A751 muestra TRUE. Con A751 seleccionada, la barra de fórmulas muestra =TODAY()=INT(NOW()).",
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
                        "ref": "A751",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B751",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 751
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A752",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B752",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 752
                  }
                ],
                "selection": "A751",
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
                  "valor": "A751"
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
                  "valor": "=TODAY()=INT(NOW())"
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
                "value": "La parte entera de la fecha con hora coincide con el día del mismo reloj. Por eso la comparación devuelve TRUE al recalcular la hoja, incluso en otro día."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar la fecha del reloj"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un informe se emitió el 5 de enero de 2026. Escribe una fórmula para su fecha de emisión y otra para ver el instante en que lo consultas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "reloj-fecha",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si dejas "
          },
          {
            "type": "inlineCode",
            "value": "=TODAY()"
          },
          {
            "type": "text",
            "value": " como fecha de entrega histórica, al recalcular otro día se mostrará la fecha nueva. Para conservar una fecha concreta, escríbela con DATE y valores fijos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/today-y-now",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina un calendario con un reloj al lado. El calendario conserva el mismo día mientras la manecilla avanza."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Al empezar el 5 de febrero de 2026 el valor es 46058. A mediodía, en la fila resaltada, se ha añadido medio día y la parte entera sigue igual.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "momento",
                  "resaltada": false
                },
                {
                  "nombre": "valor de fecha y hora",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "inicio"
                  },
                  {
                    "resaltada": false,
                    "valor": "46058"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "mediodía"
                  },
                  {
                    "resaltada": true,
                    "valor": "46058.5"
                  }
                ]
              ],
              "nombre": "un día de ejemplo"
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
            "value": "A distinguir la fecha actual del instante que incluye también la hora."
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
            "value": "En la portada del informe necesitas el día de consulta. Para mostrar la hora de consulta también necesitas el reloj."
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
            "value": "Usa el reloj para saber cuándo consultas el informe y una fecha fija para registrar cuándo ocurrió un pedido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/today-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Al valor de hoy se le suma medio día en NOW. En el ejemplo, 46058 y 46058.5 son diferentes."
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
            "value": "=DATE(2026,1,5)"
          },
          {
            "type": "text",
            "value": " conserva el día de emisión. "
          },
          {
            "type": "inlineCode",
            "value": "=NOW()"
          },
          {
            "type": "text",
            "value": " toma la fecha y la hora del reloj cuando se calcula la hoja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TODAY",
      "HOY",
      "NOW",
      "AHORA"
    ],
    "titulo": "TODAY y NOW"
  },
  "analisis-de-datos/excel/fechas-y-horas/weekday-y-weeknum": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué dos números le corresponden al domingo 11 de enero con esta regla?"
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
            "value": "WEEKDAY (DIASEM) numera los días y WEEKNUM (NUM.DE.SEMANA) numera las semanas. Con el segundo argumento 2, ambas toman el lunes como comienzo. Con esa opción WEEKNUM cuenta como semana 1 la que contiene el 1 de enero."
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
                        "value": "En A811 y A812 de Scratch escribe las dos funciones, una por celda. Usa DATE con 2026, 1 y 5 para indicar el 5 de enero."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pon el 2 después del paréntesis que cierra DATE, separado por una coma. Pulsa Entrar después de cada línea y selecciona A812."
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
              "code": "=WEEKDAY(DATE(2026,1,5),2)\n=WEEKNUM(DATE(2026,1,5),2)",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/weekday-y-weeknum/1",
              "exampleTitle": "Identificar el lunes de la segunda semana",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/weekday-y-weeknum/1",
        "resultado": [
          {
            "datos": {
              "code": "1\n2",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A811 muestra 1 y A812 muestra 2. Con A812 seleccionada, la barra de fórmulas muestra =WEEKNUM(DATE(2026,1,5),2).",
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
                        "ref": "A811",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B811",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 811
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A812",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B812",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 812
                  }
                ],
                "selection": "A812",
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
                  "valor": "A812"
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
                  "valor": "=WEEKNUM(DATE(2026,1,5),2)"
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
                "value": "El lunes es el primer día según la regla elegida. El jueves 1 de enero ya pertenecía a la semana 1, por eso el lunes 5 está en la semana 2. En la práctica se leen en A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Identificar el lunes de la segunda semana"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Calcula los dos números del lunes 12 de enero de 2026 con el mismo calendario."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "numeracion-semanal",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=WEEKDAY(DATE(2026,1,5))"
          },
          {
            "type": "text",
            "value": " devuelve 2 porque al omitir la opción el primer día es domingo. Escribe la opción 2 si tu informe empieza en lunes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/weekday-y-weeknum",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un calendario de filas semanales, un día tiene dos direcciones. La columna indica si es lunes, martes u otro día. La fila indica la semana."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La semana 1 contiene el jueves 1 de enero y termina el domingo 4. La segunda, resaltada, abarca del lunes 5 al domingo 11. El lunes 12 empieza la tercera.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "semana",
                  "resaltada": false
                },
                {
                  "nombre": "lunes",
                  "resaltada": false
                },
                {
                  "nombre": "domingo",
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
                    "valor": "diciembre"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "11"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "18"
                  }
                ]
              ],
              "nombre": "enero de 2026"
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
            "value": "A distinguir la posición del día dentro de la semana del número de semana del año."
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
            "value": "El informe dice «1» para el lunes 5 de enero de 2026 y el calendario semanal dice «2». Necesitas averiguar qué numeró cada uno."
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
            "value": "Di qué día inicia la semana y cómo se decide cuál es la primera del año."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/weekday-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "7 y 2. Es el último día de la misma semana que empezó el lunes 5."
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
            "value": "=WEEKDAY(DATE(2026,1,12),2)"
          },
          {
            "type": "text",
            "value": " da 1 y "
          },
          {
            "type": "inlineCode",
            "value": "=WEEKNUM(DATE(2026,1,12),2)"
          },
          {
            "type": "text",
            "value": " da 3. Es un nuevo lunes y empieza la semana siguiente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "WEEKDAY",
      "DIASEM",
      "WEEKNUM",
      "NUM.DE.SEMANA"
    ],
    "titulo": "WEEKDAY y WEEKNUM"
  },
  "analisis-de-datos/excel/fechas-y-horas/year-month-y-day": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si se muestra el nombre enero en vez del número en B2, sin cambiar el valor de la fecha, ¿qué devuelve MONTH?"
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
            "value": "YEAR (AÑO) extrae el año. MONTH (MES) devuelve el número del mes, de 1 a 12. DAY (DIA) devuelve el día dentro del mes. Las tres funciones reciben la fecha completa como único argumento."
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
                        "value": "En Sales, B2 contiene la fecha del pedido 101, el 5 de enero de 2026."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe una fórmula por celda en A761, A762 y A763 de Scratch. Usa la misma referencia para las tres. Pulsa Entrar después de cada fórmula y vuelve a A763."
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
              "code": "=YEAR(Sales!B2)\n=MONTH(Sales!B2)\n=DAY(Sales!B2)",
              "exampleId": "analisis-de-datos/excel/fechas-y-horas/year-month-y-day/1",
              "exampleTitle": "Leer la fecha de una venta",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/fechas-y-horas/year-month-y-day/1",
        "resultado": [
          {
            "datos": {
              "code": "2026\n1\n5",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A761 muestra 2026, A762 muestra 1 y A763 muestra 5. Con A763 seleccionada, la barra de fórmulas muestra =DAY(Sales!B2).",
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
                        "ref": "A761",
                        "selected": false,
                        "tabla": null,
                        "value": "2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B761",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 761
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A762",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B762",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 762
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A763",
                        "selected": true,
                        "tabla": null,
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B763",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 763
                  }
                ],
                "selection": "A763",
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
                  "valor": "A763"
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
                  "valor": "=DAY(Sales!B2)"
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
                "value": "El año es 2026, enero es el mes 1 y el día es 5. Se obtienen números separados que puedes comparar. La práctica usa A1, A11 y A21."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer la fecha de una venta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B5 de Sales hay una venta del 2 de febrero de 2026. Extrae el mes y el día. ¿Por qué coinciden?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "componentes-fecha",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=YEAR(2026)"
          },
          {
            "type": "text",
            "value": " da 1905 en este libro. La función interpreta 2026 como un número de serie. Pasa una fecha completa, por ejemplo la de B2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/fechas-y-horas/year-month-y-day",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una fecha estampada en un sobre. Puedes leer solo el año, el mes o el día sin cambiar el sello."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El 5 de enero de 2026 da 2026 como año, 1 como mes resaltado y 5 como día.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "parte",
                  "resaltada": false
                },
                {
                  "nombre": "lectura",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "año"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "mes"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "día"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "fecha del pedido 101"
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
            "value": "A obtener por separado el año, el mes y el día de una fecha."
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
            "value": "Tienes el día completo del pedido y quieres una columna con el mes para agrupar los pedidos de enero."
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
            "value": "Usa la fecha como entrada y elige una función para cada parte que necesitas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/year-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sigue dando 1. La función lee el mes de la fecha guardada aunque cambie el formato."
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
            "value": "=MONTH(Sales!B5)"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "=DAY(Sales!B5)"
          },
          {
            "type": "text",
            "value": " devuelven 2. Febrero es el segundo mes y la compra ocurrió el día 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "YEAR",
      "AÑO",
      "MONTH",
      "MES",
      "DAY",
      "DIA"
    ],
    "titulo": "YEAR, MONTH y DAY"
  }
};
