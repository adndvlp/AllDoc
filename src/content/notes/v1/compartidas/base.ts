// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "compartidas/base/archivo": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Son el mismo archivo informe.txt e informe.xlsx?"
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
            "value": "Un archivo es información guardada con un nombre para abrirla más tarde. Tras el punto va la extensión, que indica qué aplicación lo creó o puede abrirlo. Así lo explica Microsoft, la empresa que hace Excel. Algunas computadoras ocultan la extensión y solo muestran la parte elegida."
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
                "value": "Corta cada nombre por el punto."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Tres nombres de archivo. Al cortarlos por el punto queda la parte elegida y, resaltada, la extensión. La última columna dice qué anuncia cada extensión, que es una foto, datos o texto.",
              "operacion": "separar cada nombre por el punto",
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "nombre completo",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "vacaciones.jpg"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "gastos.xlsx"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "receta.txt"
                      }
                    ]
                  ],
                  "nombre": "archivos"
                },
                {
                  "columnas": [
                    {
                      "nombre": "parte elegida",
                      "resaltada": false
                    },
                    {
                      "nombre": "extensión",
                      "resaltada": true
                    },
                    {
                      "nombre": "anuncia",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "vacaciones"
                      },
                      {
                        "resaltada": true,
                        "valor": "jpg"
                      },
                      {
                        "resaltada": false,
                        "valor": "una foto"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "gastos"
                      },
                      {
                        "resaltada": true,
                        "valor": "xlsx"
                      },
                      {
                        "resaltada": false,
                        "valor": "datos"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "receta"
                      },
                      {
                        "resaltada": true,
                        "valor": "txt"
                      },
                      {
                        "resaltada": false,
                        "valor": "texto"
                      }
                    ]
                  ],
                  "nombre": "partes"
                }
              ]
            },
            "tipo": "datos"
          }
        ],
        "id": "compartidas/base/archivo/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "jpg, xlsx y txt. La computadora usa esa pista para elegir con qué aplicación abrir cada archivo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar la parte elegida y la extensión"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuántos de estos archivos anuncian datos de Excel: ventas-marzo.xlsx, perro.jpg, notas.txt y clientes.xlsx? ¿Cuál es la parte elegida de cada uno de los cuatro?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "archivo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Renombrar foto.jpg como foto.xlsx para convertirla. Microsoft advierte que cambiar la extensión no convierte el archivo: solo cambia el nombre. Sigue siendo una foto y Excel no podrá leerla. Devuélvele su nombre, foto.jpg. Para cambiar de tipo, ábrelo en su aplicación y guárdalo como el otro tipo, si lo permite."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "compartidas/base/archivo",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un archivo es un trabajo guardado con un nombre, como un sobre con su etiqueta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tu lista se guarda con el nombre gastos.xlsx. Otro día abres ese nombre y aparece la lista tal como la dejaste.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Escribes tu lista de gastos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Escribes tu lista de gastos",
                  "hasta": "gastos.xlsx",
                  "rotulo": "guardar con un nombre"
                }
              ],
              "nodos": [
                {
                  "rotulo": "gastos.xlsx"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "gastos.xlsx",
                  "hasta": "La misma lista otro día",
                  "rotulo": "abrir"
                }
              ],
              "nodos": [
                {
                  "rotulo": "La misma lista otro día"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Escribes tu lista de gastos → gastos.xlsx: guardar con un nombre",
            "gastos.xlsx → La misma lista otro día: abrir"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El trabajo se hace en una aplicación: lo que usas en la computadora o el celular para una tarea, como el navegador con el que lees esto. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Guardar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " conserva el trabajo como archivo; "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "abrir"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " lo vuelve a mostrar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En gastos.xlsx, el punto separa dos partes. La primera, gastos, la eliges tú. La segunda, xlsx, es la "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "extensión"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": anuncia el tipo de contenido. xlsx es la de Excel, una aplicación para ordenar datos en cuadrículas."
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
            "value": "A reconocer un archivo por su nombre y a leer su extensión."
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
            "value": "Escribes una lista de gastos y apagas la computadora. Mañana quieres seguir con esa lista, no empezarla de nuevo. Para eso debe quedar guardada con un nombre."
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
            "value": "Guardar con nombre permite reabrir el trabajo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que sigue al punto anuncia el contenido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Renombrar cambia la etiqueta, nunca lo de dentro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/windows/extensiones-de-nombre-de-archivo-comunes-en-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. La extensión también es parte del nombre, y es distinta: uno anuncia texto y el otro, datos de Excel."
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
            "value": "Dos: ventas-marzo.xlsx y clientes.xlsx, por su extensión xlsx. Las partes elegidas son ventas-marzo, perro, notas y clientes. El guion es parte del nombre elegido: solo el punto separa la extensión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "archivo",
      "archivos",
      "extensión"
    ],
    "titulo": "Archivo"
  }
};
