// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/google-sheets/conversiones/conversion-de-separadores-regionales": {
    "anticipa": [],
    "comparacion": {
      "contenido": [
        {
          "datos": [
            {
              "type": "text",
              "value": "Allí, NUMBERVALUE recibe el texto y los dos separadores, y hace el cambio por ti. Aquí lo haces con SUBSTITUTE y VALUE."
            }
          ],
          "tipo": "texto"
        }
      ],
      "titulo": "Si vienes de Excel"
    },
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra factura del mismo proveedor dice 12.500,75. ¿Qué texto queda después de quitar los miles? ¿Qué número da la fórmula completa?"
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
                "value": "separador decimal"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es el signo que va antes de los decimales. El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "separador de miles"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " agrupa las cifras de tres en tres. La configuración regional del archivo decide cuál es cada uno. Si un texto trae los de otro país, arréglalo antes de usar VALUE, en este orden:"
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
                    "value": "Quita los separadores de miles."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cambia el separador decimal por el de tu archivo."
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
            "datos": [
              {
                "type": "text",
                "value": "La factura dice 1.234,50."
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
                        "value": "En Practica, haz clic en A1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula y pulsa Entrar:"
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
              "code": "=VALUE(SUBSTITUTE(SUBSTITUTE(\"1.234,50\",\".\",\"\"),\",\",\".\"))",
              "exampleId": "analisis-de-datos/google-sheets/conversiones/conversion-de-separadores-regionales/1",
              "exampleTitle": "Convertir un importe de España en un archivo de Estados Unidos",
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
                        "value": "Vuelve a hacer clic en A1."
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
        "id": "analisis-de-datos/google-sheets/conversiones/conversion-de-separadores-regionales/1",
        "resultado": [
          {
            "datos": {
              "code": "1234.5",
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
              "descripcion": "La hoja Practica, en un archivo que sigue a Estados Unidos, después de pulsar Entrar y volver a A1. La celda muestra 1234.5 y la barra de fórmulas, una función VALUE con dos SUBSTITUTE dentro.",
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
                        "value": "1234.5"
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
                  "valor": "=VALUE(SUBSTITUTE(SUBSTITUTE(\"1.234,50\",\".\",\"\"),\",\",\".\"))"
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
                "value": "Se lee de dentro hacia fuera. El primer SUBSTITUTE quita el punto y deja 1234,50. El segundo cambia la coma por un punto y deja 1234.50. VALUE convierte ese texto en número."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Convertir un importe de España en un archivo de Estados Unidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una relojería de Suiza separa los miles con un apóstrofo. Sus importes llegaron como texto. ¿Qué escribes en B2 para convertirlos y copiarlo hasta B3? ¿Por qué esta vez basta un solo SUBSTITUTE?"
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
          "descripcion": "La hoja Facturas del archivo Relojería, una tienda de Suiza. Los importes son 1'234.50 y 980.25, los dos guardados como texto. La columna número está vacía y B2, seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Facturas",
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
                    "value": "importe"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "número"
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
                    "value": "1'234.50"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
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
                    "texto": true,
                    "value": "980.25"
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
            "tabla": null,
            "texto": [
              "A3"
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
              "valor": "Relojería"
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
              "activa": "Facturas",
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
                "Facturas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "separadores-regionales",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hacer los dos cambios al revés, primero la coma y después el punto:"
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
          "descripcion": "La hoja Practica con los dos SUBSTITUTE en el orden contrario. A1 muestra 123450.",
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
                    "value": "123450"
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
              "valor": "=VALUE(SUBSTITUTE(SUBSTITUTE(\"1.234,50\",\",\",\".\"),\".\",\"\"))"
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
            "value": "Muestra 123450, cien veces más, y sin ningún aviso. Al cambiar primero la coma queda 1.234.50. Ya no se distingue el punto de los miles del de los decimales, y el segundo cambio borra los dos. Quita antes los miles."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/conversion-de-separadores-regionales",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En unos países el punto separa los miles y la coma, los decimales. En otros es al revés. Para pasar de uno a otro, primero quitas el signo de los miles, que solo ayuda a leer. Después cambias el de los decimales:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El texto de la factura es 1.234,50. Al quitar el punto queda 1234,50. Al cambiar la coma por un punto queda 1234.50.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "En la factura: 1.234,50"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "En la factura: 1.234,50",
                  "hasta": "Sin el punto: 1234,50",
                  "rotulo": "quitas el punto"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Sin el punto: 1234,50"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Sin el punto: 1234,50",
                  "hasta": "Con punto decimal: 1234.50",
                  "rotulo": "cambias la coma"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Con punto decimal: 1234.50"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "En la factura: 1.234,50 → Sin el punto: 1234,50: quitas el punto",
            "Sin el punto: 1234,50 → Con punto decimal: 1234.50: cambias la coma"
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
            "value": "A convertir en número un importe escrito con el punto y la coma de otro país."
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
            "value": "Un proveedor de España te manda una factura de 1.234,50. Tu archivo sigue a Estados Unidos, donde ese importe se escribe 1,234.50. VALUE no reconoce el de la factura y da un error."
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
            "value": "Compara un importe convertido con el de la factura antes de pagar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094220?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional",
      "analisis-de-datos/google-sheets/texto/substitute",
      "analisis-de-datos/google-sheets/conversiones/value"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Queda 12500,75, y la fórmula da 12500.75."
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
          "descripcion": "La hoja Practica con la fórmula escrita en A1. La celda muestra 12500.75.",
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
                    "value": "12500.75"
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
              "valor": "=VALUE(SUBSTITUTE(SUBSTITUTE(\"12.500,75\",\".\",\"\"),\",\",\".\"))"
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
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B2, "
          },
          {
            "type": "inlineCode",
            "value": "=VALUE(SUBSTITUTE(A2,\"'\",\"\"))"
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
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Facturas con la fórmula copiada hasta B3. La columna número muestra 1234.5 y 980.25.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Facturas",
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
                    "value": "importe"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "número"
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
                    "value": "1'234.50"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": true,
                    "tabla": null,
                    "value": "1234.5"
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
                    "texto": true,
                    "value": "980.25"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "980.25"
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "B2",
            "tabla": null,
            "texto": [
              "A3"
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
              "valor": "Relojería"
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
              "valor": "=VALUE(SUBSTITUTE(A2,\"'\",\"\"))"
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
              "activa": "Facturas",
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
                "Facturas"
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
            "value": "Basta uno porque la relojería ya escribe los decimales con punto, como tu archivo. Solo sobra el apóstrofo. En A3 no hay ninguno, y SUBSTITUTE deja ese texto igual."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "separador decimal",
      "separador de miles",
      "separadores regionales"
    ],
    "titulo": "Conversión de separadores regionales"
  },
  "analisis-de-datos/google-sheets/conversiones/definicion": {
    "anticipa": [
      "funcion-value"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué muestra "
          },
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(\"300\")"
          },
          {
            "type": "text",
            "value": "? ¿Y "
          },
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(VALUE(\"300\"))"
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
            "value": "Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "conversión"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " toma un dato de un tipo y da otro que significa lo mismo, pero de otro tipo. El dato de origen no cambia. Las dos más usadas van en sentidos contrarios:"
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
                    "value": "de texto a número, para calcular;"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "de número o de fecha a texto, para leerlo dentro de una frase."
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
            "value": "Elegir otro formato en el menú no convierte nada: la celda sigue guardando lo mismo."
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
                "value": "El importe es \"300\". Va entre comillas, así que es un texto, aunque solo tenga cifras."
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
                        "value": "En Practica, haz clic en A1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula y pulsa Entrar:"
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
              "code": "=VALUE(\"300\")",
              "exampleId": "analisis-de-datos/google-sheets/conversiones/definicion/1",
              "exampleTitle": "Convertir un importe que llegó como texto",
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
                        "value": "Vuelve a hacer clic en A1."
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
        "id": "analisis-de-datos/google-sheets/conversiones/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "300",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 300, un número, y la barra de fórmulas, =VALUE(\"300\").",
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
                        "value": "300"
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
                  "valor": "=VALUE(\"300\")"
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
                "type": "inlineCode",
                "value": "VALUE"
              },
              {
                "type": "text",
                "value": " (valor) lee el texto y da el número que está escrito en él. La celda guarda ahora un 300 que se puede sumar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Convertir un importe que llegó como texto"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuál de estos datos pasas a número, cuál a texto y cuál dejas como está? ¿Por qué? El 45 y el 0075 están guardados como texto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tienes el precio 45 y quieres sumarlo. Tienes una fecha y quieres leerla en un aviso. Tienes el código 0075 y quieres imprimirlo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tienes",
                  "resaltada": false
                },
                {
                  "nombre": "quieres",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "el precio 45"
                  },
                  {
                    "resaltada": false,
                    "valor": "sumarlo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "una fecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "leerla en un aviso"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "el código 0075"
                  },
                  {
                    "resaltada": false,
                    "valor": "imprimirlo"
                  }
                ]
              ],
              "nombre": "tres datos"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "conversion-de-tipo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Convertir un código porque parece un número. El código de un producto es 007:"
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
          "descripcion": "La hoja Practica con =VALUE(\"007\"). A1 muestra 7.",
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
                    "value": "7"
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
              "valor": "=VALUE(\"007\")"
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
            "value": "Para calcular, 007 y 7 son lo mismo. En la etiqueta del producto no lo son. Un código no se convierte: déjalo como texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El cargador de tu celular no entra en los enchufes de otro país. Con un adaptador entra, y el cargador sigue siendo el mismo. Una conversión hace de adaptador entre un dato y el lugar donde lo quieres usar:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tienes el texto 300 y lo quieres sumar, así que pasa a número. Tienes una fecha y la quieres poner en una frase, así que pasa a texto.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tienes",
                  "resaltada": false
                },
                {
                  "nombre": "para",
                  "resaltada": false
                },
                {
                  "nombre": "pasa a",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "texto 300"
                  },
                  {
                    "resaltada": false,
                    "valor": "sumar"
                  },
                  {
                    "resaltada": false,
                    "valor": "número"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "una fecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "una frase"
                  },
                  {
                    "resaltada": false,
                    "valor": "texto"
                  }
                ]
              ],
              "nombre": "dos adaptadores"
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
            "value": "A pasar un dato de un tipo a otro cuando lo vas a usar de otra manera."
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
            "value": "Te mandan una lista de gastos. Los importes se ven bien, pero la suma da 0: llegaron guardados como texto. Otras veces pasa al revés. Quieres poner una fecha dentro de una frase y sale un número como 46235."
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
            "value": "Pregúntate qué vas a hacer con el dato, no cómo se ve."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094220?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera muestra FALSE y la segunda, TRUE. Se ven igual, pero solo el segundo 300 es un número."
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
          "descripcion": "La hoja Practica con las dos fórmulas escritas en A1 y A2. A1 muestra FALSE y A2, que está seleccionada, TRUE.",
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
                    "selected": false,
                    "tabla": null,
                    "value": "FALSE"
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
                    "selected": true,
                    "tabla": null,
                    "value": "TRUE"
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
              "valor": "A2"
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
              "valor": "=ISNUMBER(VALUE(\"300\"))"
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
                    "value": "El precio pasa a número, porque vas a sumarlo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La fecha pasa a texto. Si la unes al aviso sin convertirla, se lee su número de serie."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El código se queda como está. Nadie va a sumarlo, y como número perdería sus dos ceros."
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
      "conversión",
      "conversiones"
    ],
    "titulo": "Conversiones"
  },
  "analisis-de-datos/google-sheets/conversiones/text-y-to-text": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué muestra "
          },
          {
            "type": "inlineCode",
            "value": "=TEXT(7,\"000\")"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "función TEXT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (TEXTO en español) recibe un número o una fecha y un formato entre comillas. Devuelve un texto con esa forma. El formato se arma con estas piezas:"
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
                    "value": "yyyy"
                  },
                  {
                    "type": "text",
                    "value": " es el año, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "mm"
                  },
                  {
                    "type": "text",
                    "value": " el mes y "
                  },
                  {
                    "type": "inlineCode",
                    "value": "dd"
                  },
                  {
                    "type": "text",
                    "value": " el día, los dos con dos cifras (son las iniciales de year, month y day)."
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
                    "value": "0"
                  },
                  {
                    "type": "text",
                    "value": " es un número sin decimales; "
                  },
                  {
                    "type": "inlineCode",
                    "value": "0.00"
                  },
                  {
                    "type": "text",
                    "value": ", con dos, y "
                  },
                  {
                    "type": "inlineCode",
                    "value": "0%"
                  },
                  {
                    "type": "text",
                    "value": ", un porcentaje."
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
                    "value": "000"
                  },
                  {
                    "type": "text",
                    "value": " pide tres cifras como mínimo y rellena con ceros las que falten."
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
            "value": "Un mismo formato no puede mezclar las letras de las fechas con los ceros de los números."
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
                "value": "B2 de Ventas guarda la fecha del primer pedido, 2026-08-01."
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
                        "value": "En Practica, haz clic en A1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula y pulsa Entrar:"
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
              "code": "=TEXT(Ventas!B2,\"yyyy-mm\")",
              "exampleId": "analisis-de-datos/google-sheets/conversiones/text-y-to-text/1",
              "exampleTitle": "Crear una etiqueta con el mes",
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
                        "value": "Vuelve a hacer clic en A1."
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
        "id": "analisis-de-datos/google-sheets/conversiones/text-y-to-text/1",
        "resultado": [
          {
            "datos": {
              "code": "2026-08",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2026-08 y la barra de fórmulas, =TEXT(Ventas!B2,\"yyyy-mm\").",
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
                        "value": "2026-08"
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
                  "valor": "=TEXT(Ventas!B2,\"yyyy-mm\")"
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
                "value": "El formato pide el año, un guion y el mes. El día no sale porque no está en el molde. En Ventas, B2 sigue guardando la fecha completa; lo de Practica es un texto, hecho para leerse."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear una etiqueta con el mes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un teatro prepara su programa. ¿Qué escribes en C2 para leer 04/09: Coro, con el día primero, y poder copiarlo hasta C3? ¿Qué cambias para un país donde se escribe primero el mes?"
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
          "descripcion": "La hoja Septiembre del archivo Programa. El 4 de septiembre de 2026 actúa el Coro y el 12, la Banda. La columna cartel está vacía y C2, seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Septiembre",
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
                    "value": "fecha"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "función"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "cartel"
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
                    "value": "2026-09-04"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "Coro"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
                    "value": "2026-09-12"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Banda"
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
              "valor": "Programa"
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
              "activa": "Septiembre",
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
                "Septiembre"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-text",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar las comillas del formato:"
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
          "descripcion": "La hoja Practica con =TEXT(Ventas!B2,yyyy-mm). A1 muestra el error #NAME?",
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
                    "value": "#NAME?"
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
              "valor": "=TEXT(Ventas!B2,yyyy-mm)"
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
            "value": "Sin comillas, Google Sheets busca algo que se llame yyyy y no lo encuentra. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "\"yyyy-mm\""
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/text-y-to-text",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la misma masa haces galletas en forma de estrella o de luna: depende del molde. En TEXT la masa es el número o la fecha, y el molde lo escribes tú entre comillas. Con la fecha 1 de agosto de 2026:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el molde yyyy-mm sale 2026-08. Con dd/mm/yyyy sale 01/08/2026. Con yyyy sale solo 2026.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "molde",
                  "resaltada": false
                },
                {
                  "nombre": "sale",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "yyyy-mm"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026-08"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "dd/mm/yyyy"
                  },
                  {
                    "resaltada": false,
                    "valor": "01/08/2026"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "yyyy"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026"
                  }
                ]
              ],
              "nombre": "tres moldes"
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
            "value": "A convertir un número o una fecha en texto con la forma que tú elijas."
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
            "value": "Quieres rotular cada venta con su mes, como 2026-08. La celda guarda la fecha completa, con su día. TO_TEXT conservaría el día, porque conserva todo lo que se ve."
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
            "value": "Si la celda ya se ve como quieres, basta con TO_TEXT."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094139?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/conversiones/to-text",
      "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Muestra 007. El 7 tiene una sola cifra, y el formato pide tres."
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
          "descripcion": "La hoja Practica con la fórmula escrita en A1. La celda muestra 007.",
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
                    "value": "007"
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
              "valor": "=TEXT(7,\"000\")"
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
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En C2, "
          },
          {
            "type": "inlineCode",
            "value": "=TEXT(A2,\"dd/mm\")&\": \"&B2"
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
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Septiembre con la fórmula copiada hasta C3. La columna cartel dice 04/09: Coro y 12/09: Banda.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Septiembre",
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
                    "value": "fecha"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "función"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "cartel"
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
                    "value": "2026-09-04"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "Coro"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": "04/09: Coro"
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
                    "value": "2026-09-12"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Banda"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "12/09: Banda"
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
              "valor": "Programa"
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
              "valor": "=TEXT(A2,\"dd/mm\")&\": \"&B2"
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
              "activa": "Septiembre",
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
                "Septiembre"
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
            "value": "Para el otro país cambias "
          },
          {
            "type": "inlineCode",
            "value": "\"dd/mm\""
          },
          {
            "type": "text",
            "value": " por "
          },
          {
            "type": "inlineCode",
            "value": "\"mm/dd\""
          },
          {
            "type": "text",
            "value": ", y sale 09/04: Coro. Las fechas de la columna A no se tocan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función TEXT",
      "TEXTO"
    ],
    "titulo": "TEXT y TO_TEXT"
  },
  "analisis-de-datos/google-sheets/conversiones/to-pure-number": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "B1 se ve 25.00% (es la de la hoja Resumen). ¿Qué muestra "
          },
          {
            "type": "inlineCode",
            "value": "=TO_PURE_NUMBER(B1)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "TO_PURE_NUMBER"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " recibe un dato y devuelve su número sin formato de porcentaje, moneda, fecha u hora. La celda de origen conserva el suyo. Si el dato no es un número, lo devuelve sin cambios."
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
                "value": "En la hoja Pedidos de Papelería, B2 guarda la fecha 5 de enero de 2026 y la muestra como 1/5/2026."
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
                        "value": "Abre Papelería y haz clic en la pestaña Pedidos. En C1 escribe número."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En C2 escribe esta fórmula y pulsa Entrar:"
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
              "code": "=TO_PURE_NUMBER(B2)",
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
                        "value": "Vuelve a hacer clic en C2."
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
        "id": "analisis-de-datos/google-sheets/conversiones/to-pure-number/numero-de-una-fecha",
        "resultado": [
          {
            "datos": {
              "code": "46027",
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
              "descripcion": "La hoja Pedidos de Papelería después de pulsar Entrar y volver a C2. B2 se ve 1/5/2026 y C2, 46027.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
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
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "número"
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
                        "selected": false,
                        "tabla": null,
                        "value": "1/5/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": null,
                        "value": "46027"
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
                  "valor": "=TO_PURE_NUMBER(B2)"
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
                "value": "46027 es el número de serie de esa fecha. B2 se sigue viendo como antes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver una fecha y su número"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres celdas de un archivo se ven así. ¿Qué muestra TO_PURE_NUMBER con cada una? ¿Cambia lo que se ve en ellas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El importe se ve $1,250.00; el interés, 8.50%, y la hora de entrada, 12:00 PM, el mediodía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dato",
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
                    "valor": "importe"
                  },
                  {
                    "resaltada": false,
                    "valor": "$1,250.00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "interés"
                  },
                  {
                    "resaltada": false,
                    "valor": "8.50%"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "entrada"
                  },
                  {
                    "resaltada": false,
                    "valor": "12:00 PM"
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
    "ensena": "funcion-to-pure-number",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usarla para convertir un texto en número. C2 pregunta con ISNUMBER si el 001 ya lo es:"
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
          "descripcion": "La hoja Códigos de Papelería. A2 guarda el texto 001 y B2 muestra FALSE. C2 contiene =ISNUMBER(TO_PURE_NUMBER(A2)) y también muestra FALSE.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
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
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "¿y ahora?"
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
                    "selected": false,
                    "tabla": null,
                    "value": "FALSE"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
              "valor": "=ISNUMBER(TO_PURE_NUMBER(A2))"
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
            "value": "El 001 de A2 es un texto. No lleva ningún disfraz que quitar y sale igual. Leer un número escrito como texto es el trabajo de VALUE: "
          },
          {
            "type": "inlineCode",
            "value": "=VALUE(A2)"
          },
          {
            "type": "text",
            "value": " da 1."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/to-pure-number",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una fiesta de disfraces hay un león y un pirata, y debajo de cada disfraz hay una persona. Un número también puede ir disfrazado de porcentaje, de moneda o de fecha. TO_PURE_NUMBER lo muestra sin el disfraz:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Lo que se ve 25.00% es 0.25. Lo que se ve $75.00 es 75. Lo que se ve 1/5/2026 es 46027.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "se ve",
                  "resaltada": false
                },
                {
                  "nombre": "es",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "25.00%"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "$75.00"
                  },
                  {
                    "resaltada": false,
                    "valor": "75"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1/5/2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "46027"
                  }
                ]
              ],
              "nombre": "sin disfraz"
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
            "value": "A sacar el número que guarda una celda sin cambiarle el formato."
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
            "value": "Ya viste el número de una fecha cambiando el formato de su celda (en «Fecha como número»), y después tuviste que devolverle el de fecha. A veces quieres las dos cosas a la vez: la fecha en una columna y su número en la de al lado."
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
            "value": "Sirve para mirar qué hay de verdad en una celda ajena."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094243?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Muestra 0.25. Es la cuarta parte de 1, el número que escribiste antes de elegir el formato Porcentaje."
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
                    "value": "El importe da 1250: el signo, la coma y los ceros eran del formato."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El interés da 0.085, porque 8.50 de cada 100 es 8.5 ÷ 100."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La entrada da 0.5. Una hora se guarda como fracción de un día, y al mediodía ha pasado la mitad."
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
            "value": "Las tres celdas se siguen viendo igual. El número sale en la celda donde escribes la fórmula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TO_PURE_NUMBER"
    ],
    "titulo": "TO_PURE_NUMBER"
  },
  "analisis-de-datos/google-sheets/conversiones/to-pure-number-y-n": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuánto da "
          },
          {
            "type": "inlineCode",
            "value": "=N(5>4)+N(3>4)"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "función N"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " recibe un dato y devuelve siempre un número:"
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
                    "value": "TRUE da 1 y FALSE da 0;"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "un número da el mismo número, y una fecha, su número de serie;"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "un texto da 0."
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
            "value": "En los textos se distingue de TO_PURE_NUMBER, que los devuelve sin cambios."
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
                "value": "En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "=N(TRUE)\n=N(FALSE)",
              "exampleId": "analisis-de-datos/google-sheets/conversiones/to-pure-number-y-n/1",
              "exampleTitle": "Convertir TRUE y FALSE en números",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/google-sheets/conversiones/to-pure-number-y-n/1",
        "resultado": [
          {
            "datos": {
              "code": "1\n0",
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
              "descripcion": "La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 1 y A2, 0.",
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
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "selected": true,
                        "tabla": null,
                        "value": "0"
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
                  "valor": "A2"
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
                  "valor": "=N(FALSE)"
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
                "value": "Al sumar las dos celdas da 1: había un solo TRUE."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Convertir TRUE y FALSE en números"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un curso de idiomas se aprueba con 6. ¿Qué escribes en C2 para ver 1 si la persona aprobó y 0 si no, y copiarlo hasta C4? ¿Qué te dice C5, que tiene "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(C2:C4)"
          },
          {
            "type": "text",
            "value": "?"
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
          "descripcion": "La hoja Notas del archivo Idiomas. Eva tiene un 7, Gil un 5 y Paz un 9. La columna aprobó está vacía y la suma, en C5, todavía es 0.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Notas",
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
                    "value": "nota"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "aprobó"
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
                    "selected": false,
                    "tabla": null,
                    "value": "7"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
                    "value": "Gil"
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
                    "value": "Paz"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "9"
                  },
                  {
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
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A5",
                    "selected": false,
                    "tabla": null,
                    "value": "suma"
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
                    "value": "0"
                  }
                ],
                "fija": false,
                "number": 5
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
              "valor": "Idiomas"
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
              "activa": "Notas",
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
                "Notas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-n",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar N con números que llegaron como texto. En B3, 15 es un texto:"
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
          "descripcion": "La hoja Visitas del archivo Zoológico. Los grupos A, B y C tienen 20, 15 y 30 niños, y el 15 está guardado como texto. En la columna C, N da 20, 0 y 30. C5 muestra la suma, 50.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Visitas",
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
                    "value": "grupo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "niños"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "N"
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
                    "selected": false,
                    "tabla": null,
                    "value": "20"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "20"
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
                    "texto": true,
                    "value": "15"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "0"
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
                    "value": "C"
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
                    "selected": false,
                    "tabla": null,
                    "value": "30"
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
                    "value": "suma"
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
                    "value": "50"
                  }
                ],
                "fija": false,
                "number": 5
              }
            ],
            "selection": "C5",
            "tabla": null,
            "texto": [
              "B3"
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
              "valor": "Zoológico"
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
              "valor": "C5"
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
              "activa": "Visitas",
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
                "Visitas"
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
            "value": "La suma correcta es 65. N cambió el texto 15 por 0, y no hay ningún error que te avise. Para leerlo como número usa "
          },
          {
            "type": "inlineCode",
            "value": "=VALUE(B3)"
          },
          {
            "type": "text",
            "value": ", que da 15."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/to-pure-number-y-n",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una clase preguntan quién va a la excursión. Cada mano levantada cuenta 1 y las demás, 0. N hace eso con cada respuesta:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera respuesta es TRUE y N da 1. La segunda es FALSE y N da 0. La tercera es TRUE y N da 1.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "respuesta",
                  "resaltada": false
                },
                {
                  "nombre": "N da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "FALSE"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "las manos"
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
            "value": "A convertir un sí o un no en 1 o 0 para poder sumarlo."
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
            "value": "Una columna dice TRUE si el alumno entregó la tarea y FALSE si no. Quieres sumar las entregas de cada mes, y SUM solo suma números."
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
            "value": "Un 0 de N puede ser un cero, un no o un texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093357?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/conversiones/to-pure-number",
      "analisis-de-datos/google-sheets/conversiones/value",
      "analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 1. La primera comparación es verdadera y vale 1. La segunda es falsa y vale 0."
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
          "descripcion": "La hoja Practica con la fórmula escrita en A1. La celda muestra 1.",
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
                    "value": "1"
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
              "valor": "=N(5>4)+N(3>4)"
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
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En C2, "
          },
          {
            "type": "inlineCode",
            "value": "=N(B2>=6)"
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
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Notas con la fórmula copiada hasta C4. Eva muestra 1; Gil, 0, y Paz, 1. C5 muestra 2.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Notas",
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
                    "value": "nota"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "aprobó"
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
                    "selected": false,
                    "tabla": null,
                    "value": "7"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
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
                    "value": "Gil"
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
                    "value": "0"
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
                    "value": "Paz"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "9"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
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
                    "value": "suma"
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
                    "value": "2"
                  }
                ],
                "fija": false,
                "number": 5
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
              "valor": "Idiomas"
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
              "valor": "=N(B2>=6)"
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
              "activa": "Notas",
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
                "Notas"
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
            "value": "C5 dice cuántas personas aprobaron: 2. La comparación da TRUE o FALSE, y N la convierte en algo que SUM puede sumar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función N"
    ],
    "titulo": "TO_PURE_NUMBER y N"
  },
  "analisis-de-datos/google-sheets/conversiones/to-text": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "B2 guarda 80 y se ve $80.00. ¿Qué muestra "
          },
          {
            "type": "inlineCode",
            "value": "=TO_TEXT(B2)"
          },
          {
            "type": "text",
            "value": "? ¿Y "
          },
          {
            "type": "inlineCode",
            "value": "=TO_TEXT(80)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "TO_TEXT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " recibe un número o una fecha y devuelve un texto que se lee igual que su celda, con el signo de la moneda, el % o la forma de la fecha. Si el dato ya es un texto, lo devuelve sin cambios."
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
                "value": "En la hoja Resumen de Papelería, B1 guarda 0.25 y muestra 25.00%. Le diste ese formato en «Porcentaje»."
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
                        "value": "Abre Papelería y haz clic en la pestaña Resumen."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A4 escribe esta fórmula y pulsa Entrar:"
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
              "code": "=\"Con tarjeta: \"&TO_TEXT(B1)",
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
                        "value": "Vuelve a hacer clic en A4."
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
        "id": "analisis-de-datos/google-sheets/conversiones/to-text/frase-con-porcentaje",
        "resultado": [
          {
            "datos": {
              "code": "Con tarjeta: 25.00%",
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
              "descripcion": "La hoja Resumen de Papelería después de pulsar Entrar y volver a A4. B1 se ve 25.00%. A4 dice Con tarjeta: 25.00%.",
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
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": true,
                        "tabla": null,
                        "value": "Con tarjeta: 25.00%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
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
                  "valor": "A4"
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
                  "valor": "=\"Con tarjeta: \"&TO_TEXT(B1)"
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
                "value": "TO_TEXT entrega 25.00% y & lo une a la frase. Con "
              },
              {
                "type": "inlineCode",
                "value": "=\"Con tarjeta: \"&B1"
              },
              {
                "type": "text",
                "value": " leerías Con tarjeta: 0.25."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Poner un porcentaje en una frase"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una juguería guarda sus precios con formato de moneda. ¿Qué escribes en C2 para leer limón: $3.50 y poder copiarlo hasta C3? ¿Qué leerías sin TO_TEXT?"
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
          "descripcion": "La hoja Carta del archivo Juguería. El jugo de limón cuesta $3.50 y el de mango, $4.00. La columna cartel está vacía y C2, seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Carta",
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
                    "value": "jugo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "cartel"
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
                    "value": "limón"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "$3.50"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
                    "value": "mango"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "$4.00"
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
              "valor": "Juguería"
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
              "activa": "Carta",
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
                "Carta"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-to-text",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Convertir una columna de precios y después sumar los resultados. C4 tiene "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(C2:C3)"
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
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Precios del archivo Dulcería. La columna C repite los precios $2.00 y $5.00, convertidos con TO_TEXT. En C4, la suma de esa columna es 0.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Precios",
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
                    "value": "dulce"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "TO_TEXT"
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
                    "value": "chicle"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "$2.00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "texto": true,
                    "value": "$2.00"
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
                    "value": "turrón"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "$5.00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "texto": true,
                    "value": "$5.00"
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
                    "value": "suma"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": true,
                    "tabla": null,
                    "value": "0"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C4",
            "tabla": null,
            "texto": [
              "C2",
              "C3"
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
              "valor": "Dulcería"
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
              "valor": "C4"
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
              "resaltada": false,
              "sinTipos": false,
              "valor": "=SUM(C2:C3)"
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
              "activa": "Precios",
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
                "Precios"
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
            "value": "La columna C guarda textos, y SUM no los suma. Haz las cuentas con la columna de origen: "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B3)"
          },
          {
            "type": "text",
            "value": " da 7. Convierte solo lo que vas a poner en una frase."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/to-text",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La captura de pantalla de una calculadora guarda lo que se veía en ese momento, pero en la imagen ya no puedes pulsar teclas. TO_TEXT hace una captura de un número: conserva lo que muestra su celda, y ya no sirve para calcular."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una celda guarda 0.25 y se ve 25.00%, y TO_TEXT da el texto 25.00%. Otra guarda 80 y se ve $80.00, y TO_TEXT da el texto $80.00.",
          "operacion": null,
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
                },
                {
                  "nombre": "TO_TEXT da",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "0.25"
                  },
                  {
                    "resaltada": false,
                    "valor": "25.00%"
                  },
                  {
                    "resaltada": false,
                    "valor": "25.00%"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "$80.00"
                  }
                ]
              ],
              "nombre": "la captura"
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
            "value": "A poner en una frase un número tal como se ve en su celda."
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
            "value": "Una celda muestra 25.00%. La unes a una frase con & y lees 0.25, porque & toma el dato guardado. En un aviso para tus clientes quieres el porcentaje, no el decimal."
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
            "value": "Primero las cuentas, al final la conversión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094285?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/definicion",
      "analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera muestra $80.00. La segunda, 80: ese número está escrito en la fórmula, no viene de una celda y no tiene ningún formato que conservar."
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
            "value": "En C2, "
          },
          {
            "type": "inlineCode",
            "value": "=A2&\": \"&TO_TEXT(B2)"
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
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Carta con la fórmula copiada hasta C3. La columna cartel dice limón: $3.50 y mango: $4.00.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Carta",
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
                    "value": "jugo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "cartel"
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
                    "value": "limón"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "$3.50"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": "limón: $3.50"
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
                    "value": "mango"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "$4.00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "mango: $4.00"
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
              "valor": "Juguería"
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
              "valor": "=A2&\": \"&TO_TEXT(B2)"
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
              "activa": "Carta",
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
                "Carta"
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
            "value": "Sin TO_TEXT leerías limón: 3.5. La celda guarda 3.5, y el signo y el cero final solo están en su formato."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TO_TEXT"
    ],
    "titulo": "TO_TEXT"
  },
  "analisis-de-datos/google-sheets/conversiones/value": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuánto da "
          },
          {
            "type": "inlineCode",
            "value": "=VALUE(\"25%\")*200"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "función VALUE"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (VALOR en español) recibe un texto y devuelve el número escrito en él. Entiende números, porcentajes, importes con su signo de moneda, fechas y horas. Si el texto no tiene una forma que Google Sheets reconozca, muestra un error."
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
                "value": "El precio llegó como el texto 1,200.50."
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
                        "value": "En Practica, haz clic en A1."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe esta fórmula y pulsa Entrar:"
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
              "code": "=VALUE(\"1,200.50\")",
              "exampleId": "analisis-de-datos/google-sheets/conversiones/value/1",
              "exampleTitle": "Convertir un precio con coma de miles",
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
                        "value": "Vuelve a hacer clic en A1."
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
        "id": "analisis-de-datos/google-sheets/conversiones/value/1",
        "resultado": [
          {
            "datos": {
              "code": "1200.5",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 1200.5 y la barra de fórmulas, =VALUE(\"1,200.50\").",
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
                        "value": "1200.5"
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
                  "valor": "=VALUE(\"1,200.50\")"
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
                "value": "La coma solo separaba los miles, así que no se guarda. El cero del final tampoco hace falta: 1200.50 y 1200.5 son el mismo número."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Convertir un precio con coma de miles"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los precios de una carpintería llegaron como texto, y "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B3)"
          },
          {
            "type": "text",
            "value": " muestra 0. ¿Qué escribes en C2 para copiarlo hasta C3? ¿Qué mostrará C4 con "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(C2:C3)"
          },
          {
            "type": "text",
            "value": "?"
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
          "descripcion": "La hoja Precios del archivo Carpintería. En la columna precio, la mesa dice $1,500.00 y la silla, $80.50, los dos como texto. La columna número está vacía y C2, seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Precios",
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
                    "value": "mueble"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "número"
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
                    "value": "mesa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "texto": true,
                    "value": "$1,500.00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
                    "value": "silla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "texto": true,
                    "value": "$80.50"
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
                    "value": "suma"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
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
              }
            ],
            "selection": "C2",
            "tabla": null,
            "texto": [
              "B2",
              "B3"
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
              "valor": "Carpintería"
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
              "activa": "Precios",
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
                "Precios"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-value",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Darle un texto que lleva algo más que el número, como la unidad:"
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
          "descripcion": "La hoja Practica con =VALUE(\"12 kg\"). A1 muestra el error #VALUE!",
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
                    "value": "#VALUE!"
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
              "valor": "=VALUE(\"12 kg\")"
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
            "value": "Ningún número lleva dentro la palabra kg, y VALUE no la quita por su cuenta. Quítala antes con SUBSTITUTE: "
          },
          {
            "type": "inlineCode",
            "value": "=VALUE(SUBSTITUTE(\"12 kg\",\" kg\",\"\"))"
          },
          {
            "type": "text",
            "value": " muestra 12."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/conversiones/value",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un traductor oye una frase en un idioma y la repite en otro, sin cambiar lo que dice. VALUE lee un número escrito para personas y lo repite como lo guardan las celdas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El texto $1,200.50 pasa a ser el número 1200.5. El texto 25% pasa a ser 0.25. El texto 2026-08-01 pasa a ser 46235, el número de serie de esa fecha.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "texto",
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
                    "valor": "$1,200.50"
                  },
                  {
                    "resaltada": false,
                    "valor": "1200.5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "25%"
                  },
                  {
                    "resaltada": false,
                    "valor": "0.25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2026-08-01"
                  },
                  {
                    "resaltada": false,
                    "valor": "46235"
                  }
                ]
              ],
              "nombre": "lo que lee VALUE"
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
            "value": "A convertir en número un precio, un porcentaje o una fecha que llegó como texto."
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
            "value": "El programa de una tienda entrega sus precios como texto: 1,200.50 y 80.00. Los ves en su columna, pero SUM los pasa por alto. Escribirlos otra vez a mano es lento, y es fácil equivocarse."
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
            "value": "Acepta lo que quedaría como número si lo escribieras tú en una celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094220?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/conversiones/definicion",
      "analisis-de-datos/google-sheets/texto/substitute"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 50. VALUE convierte 25% en 0.25, y 0.25 × 200 = 50."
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
          "descripcion": "La hoja Practica con la fórmula escrita en A1. La celda muestra 50.",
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
                    "value": "50"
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
              "valor": "=VALUE(\"25%\")*200"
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
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En C2, "
          },
          {
            "type": "inlineCode",
            "value": "=VALUE(B2)"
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
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Precios con la fórmula copiada hasta C3. La mesa muestra 1500 y la silla, 80.5. C4 muestra la suma, 1580.5.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Precios",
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
                    "value": "mueble"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "número"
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
                    "value": "mesa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "texto": true,
                    "value": "$1,500.00"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": "1500"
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
                    "value": "silla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "texto": true,
                    "value": "$80.50"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "80.5"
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
                    "value": "suma"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": "1580.5"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C2",
            "tabla": null,
            "texto": [
              "B2",
              "B3"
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
              "valor": "Carpintería"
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
              "valor": "=VALUE(B2)"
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
              "activa": "Precios",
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
                "Precios"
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
            "value": "C4 mostrará 1580.5, que es 1500 + 80.5. SUM no sumaba la columna B porque allí solo hay textos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función VALUE",
      "VALOR"
    ],
    "titulo": "VALUE"
  }
};
