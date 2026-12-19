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
            "value": "Tienes dos archivos: informe.txt e informe.xlsx. ¿Son el mismo archivo?"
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
            "value": "Un archivo es información guardada con un nombre para poder abrirla más tarde. Su nombre completo tiene dos partes separadas por un punto: primero el nombre que elige quien lo guarda y después una extensión de tres o cuatro caracteres, casi siempre letras. La extensión también forma parte del nombre. Indica qué aplicación creó el archivo o puede abrirlo, y normalmente la añade la propia aplicación al guardar. Así lo explica la documentación de Windows, el sistema con el que funcionan muchas computadoras, que publica Microsoft, la empresa que también hace Excel. Por ejemplo, xlsx corresponde a Excel, txt a los archivos de solo texto y jpg a las fotos."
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
                "value": "Tienes tres archivos: vacaciones.jpg, gastos.xlsx y receta.txt. En cada nombre, busca el punto. Lo que está antes es el nombre que se eligió; lo que está después es la extensión."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Tres nombres de archivo. Al cortarlos por el punto queda, en la columna nombre, la parte elegida y, resaltada, la extensión. La última columna dice qué anuncia cada extensión, que es una foto, datos de Excel o solo texto.",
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
                      "nombre": "nombre",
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
                        "valor": "datos de Excel"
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
                        "valor": "solo texto"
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
                "value": "Las extensiones son jpg, xlsx y txt. Sin abrir ningún archivo sabes qué anuncia cada uno: vacaciones.jpg, una foto; gastos.xlsx, datos de Excel; y receta.txt, solo texto. La computadora usa esa misma pista para elegir con qué aplicación abrir cada uno."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar el nombre y la extensión"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te pasan cuatro archivos: ventas-marzo.xlsx, perro.jpg, notas.txt y clientes.xlsx. ¿Cuántos anuncian datos de Excel? ¿Cuál es la parte elegida de cada uno?"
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
            "value": "Cambiar la extensión a mano para convertir el archivo. Por ejemplo, renombrar foto.jpg como foto.xlsx esperando obtener datos de Excel. La documentación de Windows advierte que cambiar la extensión no convierte el archivo a otro tipo: solo cambia su nombre. El contenido sigue siendo una foto, así que ahora el nombre anuncia algo que no hay dentro y Excel no podrá leerlo como datos. Para cambiar de tipo hay que abrir el archivo con su aplicación y guardarlo de nuevo como el otro tipo, si esa aplicación lo permite."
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
            "value": "Un archivo es un trabajo guardado con un nombre. Se parece a un sobre con una etiqueta: dentro va el contenido y la etiqueta dice qué es y cómo encontrarlo."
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
            "value": "Ese trabajo lo haces en una aplicación, que es lo que usas en la computadora o en el celular para una tarea, como el navegador con el que lees esto. Guardar es pedirle a la aplicación que conserve tu trabajo como archivo, y abrir es pedirle que te lo vuelva a mostrar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El nombre gastos.xlsx tiene dos partes separadas por un punto. La primera, gastos, la eliges tú. La segunda, xlsx, se llama extensión y anuncia qué tipo de contenido hay dentro: xlsx es la extensión de Excel, una aplicación para ordenar números y textos en cuadrículas."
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
            "value": "A reconocer un archivo por su nombre y a saber qué tipo de contenido anuncia mirando las letras que van después del punto."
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
            "value": "Escribes una lista de gastos en la computadora y la apagas. Al día siguiente quieres seguir con esa misma lista, no empezar de nuevo. Para eso, tu trabajo tiene que quedar guardado con un nombre que te permita encontrarlo y volver a abrirlo."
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
            "value": "Guardar un trabajo con nombre lo convierte en algo que puedes reabrir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las letras tras el punto anuncian qué contenido debería haber dentro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Renombrar la extensión cambia la etiqueta, nunca el contenido."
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
            "value": "No. Coinciden en la parte elegida, informe, pero la extensión también es parte del nombre, y es distinta. Son dos archivos diferentes: uno anuncia solo texto y el otro, datos de Excel."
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
            "value": "Dos anuncian datos de Excel: ventas-marzo.xlsx y clientes.xlsx, porque su extensión es xlsx. Las partes elegidas son ventas-marzo, perro, notas y clientes. El guion de ventas-marzo pertenece a la parte elegida, porque solo el punto separa la extensión."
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
