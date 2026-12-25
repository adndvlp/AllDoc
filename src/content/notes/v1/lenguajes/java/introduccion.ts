// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "lenguajes/java/introduccion/archivo": {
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
            "datos": {
              "descripcion": "Tres nombres de archivo. Al cortarlos por el último punto queda la parte elegida y, resaltada, la extensión. java anuncia un programa, class su traducción y txt solo texto.",
              "operacion": "cortar por el último punto",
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
                        "valor": "Main.java"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Main.class"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "notas.txt"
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
                        "valor": "Main"
                      },
                      {
                        "resaltada": true,
                        "valor": "java"
                      },
                      {
                        "resaltada": false,
                        "valor": "programa"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Main"
                      },
                      {
                        "resaltada": true,
                        "valor": "class"
                      },
                      {
                        "resaltada": false,
                        "valor": "traducción"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "notas"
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
        "id": "lenguajes/java/introduccion/archivo/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Main.class guarda la traducción del programa de Main.java. Lo verás en la ficha siguiente."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La extensión se suele escribir con su punto delante: .java, .class."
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
            "value": "¿Cuántos de estos archivos tienen la extensión java: Main.java, Saludo.java, notas.txt y Datos.class? ¿Cuál es la parte elegida de cada uno?"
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
            "value": "Creer que un archivo termina en .java porque así se ve. Algunas aplicaciones añaden .txt al guardar, y la computadora puede ocultar la extensión:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Se ve Main.java, pero el nombre real es Main.java.txt. Tras el último punto, la extensión es txt.",
          "operacion": "mostrar las extensiones",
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
                    "valor": "Main.java"
                  }
                ]
              ],
              "nombre": "lo que ves"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre completo",
                  "resaltada": false
                },
                {
                  "nombre": "extensión",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Main.java.txt"
                  },
                  {
                    "resaltada": true,
                    "valor": "txt"
                  }
                ]
              ],
              "nombre": "el nombre real"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Fíjate en el nombre real. Cuando guardes tu primer programa verás cómo mostrar las extensiones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "lenguajes/java/introduccion/archivo",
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
            "value": "La extensión va tras el último punto y anuncia el contenido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La extensión real puede estar oculta."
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
            "value": "Dos: Main.java y Saludo.java. Las partes elegidas son Main, Saludo, notas y Datos. Datos.class no cuenta: su extensión es class."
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
  },
  "lenguajes/java/introduccion/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres que el saludo diga otra cosa. ¿Cambias Main.java o Main.class?"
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
            "value": "Java es un lenguaje de programación de propósito general: sirve para programas de muchos tipos. javac compila el código fuente al formato de Main.class, que ejecuta la máquina virtual de Java: un programa que sigue esas instrucciones en tu computadora. La orden java la pone en marcha."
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
                "value": "Por ahora, solo lee. Para ejecutarlo necesitas el JDK, las herramientas que traen javac y java, un editor y la terminal preparada. Los verás más adelante."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Este programa va en Main.java, dentro de una "
              },
              {
                "children": [
                  {
                    "type": "text",
                    "value": "carpeta"
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": ": un lugar que agrupa archivos, como un cajón con sobres. El programa tiene tres partes clave; el resto se explica después:"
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
                        "value": "public class Main"
                      },
                      {
                        "type": "text",
                        "value": " da nombre al programa: Main, la parte elegida de Main.java."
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
                        "value": "main"
                      },
                      {
                        "type": "text",
                        "value": ", en minúscula, marca el punto de partida: el programa empieza ahí."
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
                        "value": "System.out.println(\"Hola, Java\");"
                      },
                      {
                        "type": "text",
                        "value": " muestra el texto entre comillas."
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
              "clave": "ejemplo",
              "concepto": "lenguajes/java/introduccion/definicion",
              "ejemplo": {
                "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hola, Java\");\n    }\n}",
                "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
                "dependencies": [],
                "expected": {
                  "status": 0,
                  "stderr": "",
                  "stdout": "Hola, Java\n"
                },
                "external": true,
                "filename": "Main.java",
                "id": "java/introduccion/definicion/ejemplo",
                "instructions": "Muestra un saludo con un programa completo.",
                "language": "java",
                "mainClass": "Main",
                "minJava": 8,
                "profile": "java-local",
                "referenceJava": 21,
                "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
                "resultKind": "salida",
                "resultLabel": "Ver salida esperada",
                "textOutput": "Hola, Java\n",
                "title": "Muestra un saludo con un programa completo"
              },
              "fuente": "curso",
              "herramienta": "java"
            },
            "tipo": "receta"
          }
        ],
        "id": "lenguajes/java/introduccion/definicion/ejemplo",
        "resultado": [
          {
            "datos": {
              "descripcion": "Escribes las órdenes javac --release 21 -encoding UTF-8 Main.java y java Main. La terminal muestra: Hola, Java.",
              "indicador": "$",
              "lineas": [
                {
                  "texto": "javac --release 21 -encoding UTF-8 Main.java",
                  "tipo": "escribe"
                },
                {
                  "texto": "java Main",
                  "tipo": "escribe"
                },
                {
                  "texto": "Hola, Java",
                  "tipo": "muestra"
                }
              ]
            },
            "tipo": "terminal"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El signo $ lo pone la terminal: no lo escribes."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "inlineCode",
                "value": "--release 21"
              },
              {
                "type": "text",
                "value": " pide las reglas de Java 21. "
              },
              {
                "type": "inlineCode",
                "value": "-encoding UTF-8"
              },
              {
                "type": "text",
                "value": " dice cómo están guardadas las letras, para que la ñ y los acentos lleguen bien."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "javac no muestra nada si todo va bien, pero la carpeta cambia:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Después de compilar, la carpeta del ejemplo tiene dos archivos. Main.java, que escribiste tú, y Main.class, que creó javac.",
              "pasos": [],
              "raices": [
                {
                  "hijos": [
                    {
                      "hijos": [],
                      "rotulo": "Main.java · lo escribiste tú"
                    },
                    {
                      "hijos": [],
                      "rotulo": "Main.class · lo creó javac"
                    }
                  ],
                  "rotulo": "Carpeta del ejemplo"
                }
              ],
              "relaciones": [
                "Carpeta del ejemplo contiene Main.java · lo escribiste tú",
                "Carpeta del ejemplo contiene Main.class · lo creó javac"
              ],
              "tipo": "contenedor"
            },
            "tipo": "diagrama"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "A java se le da Main, sin .class."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mostrar un saludo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres que el programa muestre Hola, Ana. ¿Qué cambiarías, qué órdenes escribirías y qué aparecería?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "java",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Guardar el código con otro nombre, como Saludo.java o main.java, con minúscula. javac se detiene y no crea Main.class:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Escribes la orden javac para Saludo.java. La terminal muestra un error en la línea 1. Dice que Main debe guardarse en un archivo llamado Main.java.",
          "indicador": "$",
          "lineas": [
            {
              "texto": "javac --release 21 -encoding UTF-8 Saludo.java",
              "tipo": "escribe"
            },
            {
              "texto": "Saludo.java:1: error: class Main is public, should be declared in a file named Main.java",
              "tipo": "muestra"
            },
            {
              "texto": "public class Main {",
              "tipo": "muestra"
            },
            {
              "texto": "       ^",
              "tipo": "muestra"
            },
            {
              "texto": "1 error",
              "tipo": "muestra"
            }
          ]
        },
        "tipo": "terminal"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En inglés, el mensaje dice: error en la línea 1; Main es pública (public) y debe ir en un archivo llamado Main.java. Guarda el código otra vez como Main.java, con M mayúscula, y compila de nuevo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "lenguajes/java/introduccion/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un programa es una lista de instrucciones para la computadora. En Java se escribe como texto, en un archivo con extensión .java. Ese texto es el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "código fuente"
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
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El texto no funciona tal cual. Pasa por dos pasos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Main.java es el texto que escribes. La orden javac lo compila, es decir, lo traduce, y crea Main.class. La orden java ejecuta Main.class y la terminal muestra Hola, Java.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Main.java · el texto que escribes"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Main.java · el texto que escribes",
                  "hasta": "Main.class · la traducción",
                  "rotulo": "javac compila (traduce)"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Main.class · la traducción"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Main.class · la traducción",
                  "hasta": "Hola, Java · en la terminal",
                  "rotulo": "java ejecuta (pone en marcha)"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Hola, Java · en la terminal"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Main.java · el texto que escribes → Main.class · la traducción: javac compila (traduce)",
            "Main.class · la traducción → Hola, Java · en la terminal: java ejecuta (pone en marcha)"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Compilar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es traducir; "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "ejecutar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", poner en marcha lo traducido. Las dos órdenes, javac y java, se escriben en la "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "terminal"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": una ventana donde escribes una orden y pulsas la tecla Entrar (Enter), en lugar de hacer clic."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "java en minúscula es la orden; Java con mayúscula, el lenguaje."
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
            "value": "A reconocer qué es Java y a seguir los dos pasos que convierten un texto en un programa que funciona."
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
            "value": "Quieres que la computadora muestre un saludo. No entiende frases como «saluda». Necesita instrucciones exactas, escritas en un lenguaje que sepa traducir. Java es uno de esos lenguajes."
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
            "value": "El código fuente es texto en un archivo .java."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "javac compila y crea el .class. java lo ejecuta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El nombre tras public class y el del archivo coinciden, mayúsculas incluidas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-1.html",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Main.java. Main.class es la traducción: javac la vuelve a crear cada vez que compilas."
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
            "value": "Cambiarías solo el texto entre comillas: "
          },
          {
            "type": "inlineCode",
            "value": "System.out.println(\"Hola, Ana\");"
          },
          {
            "type": "text",
            "value": ". Guardarías Main.java y escribirías las dos órdenes completas del ejemplo: primero la de javac y después java Main. Aparecería Hola, Ana."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Java"
    ],
    "titulo": "Introducción y entorno"
  }
};
