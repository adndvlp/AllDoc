// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/cadenas/definicion",
    "remember": "Guarda el valor devuelto si necesitas el texto transformado. La variable original sigue apuntando a la cadena inicial.",
    "related": [
      "lenguajes/java/cadenas/equals"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/definicion/conservar-original",
        "title": "Transformar una cadena y conservar el original",
        "language": "java",
        "code": "import java.util.Locale;\n\npublic class Main {\n    public static void main(String[] args) {\n        String original = \"Java\";\n        String mayusculas = original.toUpperCase(Locale.ROOT);\n        System.out.println(original);\n        System.out.println(mayusculas);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Guarda el resultado de convertir el texto a mayúsculas y muestra ambos valores.",
        "requirements": "JDK 21 de referencia. El código usa la biblioteca estándar de Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Java\nJAVA\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Java\nJAVA\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/string",
    "remember": "Reasignar una variable de tipo String cambia a qué cadena apunta esa variable. Otras referencias siguen apuntando a la cadena anterior.",
    "related": [
      "lenguajes/java/cadenas/definicion",
      "lenguajes/java/cadenas/reemplazo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/string/ejemplo",
        "title": "Conserva un alias al reasignar una variable de texto",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String estado = \"nuevo\";\n        String anterior = estado;\n        estado = estado.replace(\"nuevo\", \"enviado\");\n        System.out.println(anterior);\n        System.out.println(estado);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Conserva un alias al reasignar una variable de texto.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "nuevo\nenviado\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "nuevo\nenviado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/concatenacion",
    "remember": "Usa paréntesis para calcular una suma antes de incorporarla a una cadena.",
    "related": [
      "lenguajes/java/operadores/precedencia",
      "lenguajes/java/cadenas/string-builder"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.18.1",
    "examples": [
      {
        "id": "java/cadenas/concatenacion/ejemplo",
        "title": "Compara concatenar cifras con insertar el total de una suma",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Total \" + 2 + 3);\n        System.out.println(\"Total \" + (2 + 3));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara concatenar cifras con insertar el total de una suma.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total 23\nTotal 5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Total 23\nTotal 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/longitud-caracteres",
    "remember": "Un punto de código puede ocupar dos posiciones de char. Si necesitas contar lo que una persona percibe como un carácter, considera también los grupos de grafemas.",
    "related": [
      "lenguajes/java/tipos-variables/boolean-char",
      "lenguajes/java/cadenas/substring"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/longitud-caracteres/ejemplo",
        "title": "Compara unidades UTF-16 y puntos de código en texto con un símbolo suplementario",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String texto = \"A🦫\";\n        System.out.println(texto.length());\n        System.out.println(texto.charAt(0));\n        System.out.println(texto.codePoints().count());\n        System.out.println(texto.codePointAt(1));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara unidades UTF-16 y puntos de código en texto con un símbolo suplementario.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nA\n2\n129451\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\nA\n2\n129451\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/equals",
    "remember": "Usa `equals` para comprobar el contenido de dos cadenas. Entre referencias, `==` comprueba si ambas apuntan al mismo objeto.",
    "note": "El ejemplo crea dos instancias para que la diferencia sea observable. Si el receptor puede ser `null`, usa `Objects.equals(a, b)` para comparar contenido sin llamar a un método sobre esa referencia. Para comparaciones lingüísticas usa `Collator` con la configuración regional correspondiente.",
    "related": [
      "lenguajes/java/cadenas/definicion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21.3",
    "examples": [
      {
        "id": "java/cadenas/equals/identidad-contenido",
        "title": "Identidad frente a contenido",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String primera = new String(\"Java\");\n        String segunda = new String(\"Java\");\n        System.out.println(primera == segunda);\n        System.out.println(primera.equals(segunda));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara dos instancias distintas que contienen el mismo texto.",
        "requirements": "JDK 21 de referencia. El código usa la biblioteca estándar de Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "false\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/compare-to",
    "remember": "Comprueba el signo, porque el resultado puede tener cualquier magnitud. Usa Collator si necesitas orden lingüístico.",
    "related": [
      "lenguajes/java/cadenas/equals",
      "lenguajes/java/arrays/orden-busqueda"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/compare-to/ejemplo",
        "title": "Compara dos códigos y comprueba cuándo coinciden",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.signum(\"L12\".compareTo(\"L2\")));\n        System.out.println(\"L2\".compareTo(\"L2\"));\n        System.out.println(Integer.signum(\"L2\".compareTo(\"L12\")));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara dos códigos y comprueba cuándo coinciden.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-1\n0\n1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-1\n0\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/substring",
    "remember": "Verifica que 0 <= inicio <= fin <= length. Igualar inicio y fin devuelve la cadena vacía.",
    "related": [
      "lenguajes/java/cadenas/longitud-caracteres",
      "lenguajes/java/cadenas/busqueda"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/substring/ejemplo",
        "title": "Separa el código y el número de una referencia",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String referencia = \"MX-007\";\n        System.out.println(referencia.substring(0, 2));\n        System.out.println(referencia.substring(3));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Separa el código y el número de una referencia.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "MX\n007\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "MX\n007\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/busqueda",
    "remember": "Usa indexOf cuando necesites cortar a partir de una coincidencia. Comprueba -1 antes de usar el índice.",
    "related": [
      "lenguajes/java/cadenas/substring",
      "lenguajes/java/cadenas/prefijo-sufijo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/busqueda/ejemplo",
        "title": "Localiza el separador y comprueba un texto ausente",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String pedido = \"MX:008\";\n        System.out.println(pedido.indexOf(\":\"));\n        System.out.println(pedido.indexOf(\"/\"));\n        System.out.println(pedido.contains(\"008\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Localiza el separador y comprueba un texto ausente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n-1\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\n-1\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/prefijo-sufijo",
    "remember": "Incluye el punto al comprobar una extensión. Normaliza el caso con Locale.ROOT si el criterio admite mayúsculas.",
    "related": [
      "lenguajes/java/cadenas/equals",
      "lenguajes/java/cadenas/busqueda"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/prefijo-sufijo/ejemplo",
        "title": "Identifica el nombre de un reporte sin distinguir el caso de la extensión",
        "language": "java",
        "code": "import java.util.Locale;\n\npublic class Main {\n    public static void main(String[] args) {\n        String archivo = \"reporte-enero.CSV\";\n        System.out.println(archivo.startsWith(\"reporte-\"));\n        System.out.println(archivo.endsWith(\".csv\"));\n        System.out.println(archivo.toLowerCase(Locale.ROOT).endsWith(\".csv\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Identifica el nombre de un reporte sin distinguir el caso de la extensión.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\nfalse\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\nfalse\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/reemplazo",
    "remember": "Para sustituir un punto literal usa replace. El patrón . de replaceAll representa casi cualquier carácter.",
    "related": [
      "lenguajes/java/cadenas/string",
      "lenguajes/java/cadenas/regex"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/reemplazo/ejemplo",
        "title": "Cambia puntos literales y oculta secuencias de dígitos",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String codigo = \"MX.12.05\";\n        System.out.println(codigo.replace(\".\", \"-\"));\n        System.out.println(codigo.replaceAll(\"\\\\d+\", \"#\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cambia puntos literales y oculta secuencias de dígitos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "MX-12-05\nMX.#.#\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "MX-12-05\nMX.#.#\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/espacios",
    "remember": "Usa strip para recortar los espacios reconocidos por Character.isWhitespace. isBlank también devuelve true para la cadena vacía.",
    "related": [
      "lenguajes/java/cadenas/longitud-caracteres",
      "lenguajes/java/consola/parseo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/espacios/ejemplo",
        "title": "Compara trim y strip ante EM SPACE y reconoce una cadena en blanco",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String texto = \"\\u2003Java\\u2003\";\n        System.out.println(texto.trim().length());\n        System.out.println(texto.strip());\n        System.out.println(\"\\u2003\\t\".isBlank());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara trim y strip ante EM SPACE y reconoce una cadena en blanco.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 11.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\nJava\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 11,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "6\nJava\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/split-join",
    "remember": "Si los campos vacíos al final son significativos, llama a split con un límite negativo.",
    "note": "Si el delimitador contiene caracteres especiales de regex, escápalo o usa Pattern.quote. El ejemplo trabaja con texto simple delimitado por comas.",
    "related": [
      "lenguajes/java/cadenas/regex",
      "lenguajes/java/arrays/creacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    "examples": [
      {
        "id": "java/cadenas/split-join/ejemplo",
        "title": "Separa una fila delimitada y conserva el último campo vacío",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String fila = \"Ana,3,\";\n        String[] campos = fila.split(\",\", -1);\n        System.out.println(campos.length);\n        System.out.println(String.join(\"|\", campos));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Separa una fila delimitada y conserva el último campo vacío.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nAna|3|\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\nAna|3|\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/string-builder",
    "remember": "Usa un constructor de cadenas cuando agregues partes repetidamente y llama a toString cuando termines.",
    "related": [
      "lenguajes/java/cadenas/concatenacion",
      "lenguajes/java/cadenas/split-join"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html",
    "examples": [
      {
        "id": "java/cadenas/string-builder/ejemplo",
        "title": "Construye una lista de códigos con un separador entre valores",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder lista = new StringBuilder();\n        for (int codigo : new int[]{4, 8, 15}) {\n            if (lista.length() > 0) {\n                lista.append(\" / \");\n            }\n            lista.append(codigo);\n        }\n        System.out.println(lista.toString());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Construye una lista de códigos con un separador entre valores.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 / 8 / 15\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4 / 8 / 15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/text-blocks",
    "remember": "La posición del delimitador de cierre influye en la indentación y en el salto de línea final. Verifica los espacios si el formato importa.",
    "related": [
      "lenguajes/java/cadenas/espacios",
      "lenguajes/java/cadenas/definicion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.6",
    "examples": [
      {
        "id": "java/cadenas/text-blocks/ejemplo",
        "title": "Conserva dos espacios relativos dentro de un bloque de texto",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String reporte = \"\"\"\n                Pedido\n                  Listo\n                \"\"\";\n        System.out.print(reporte);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Conserva dos espacios relativos dentro de un bloque de texto.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 15.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pedido\n  Listo\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 15,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Pedido\n  Listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/cadenas/regex",
    "remember": "Usa find para localizar partes de una cadena y matches si el patrón debe cubrirla entera. Duplica la barra invertida cuando la escribas en un literal String.",
    "related": [
      "lenguajes/java/cadenas/reemplazo",
      "lenguajes/java/cadenas/split-join"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/regex/Matcher.html",
    "examples": [
      {
        "id": "java/cadenas/regex/ejemplo",
        "title": "Extrae los números de dos códigos dentro de una frase",
        "language": "java",
        "code": "import java.util.regex.Matcher;\nimport java.util.regex.Pattern;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern patron = Pattern.compile(\"L-(\\\\d{2})\");\n        Matcher codigos = patron.matcher(\"L-07 y L-23\");\n        while (codigos.find()) {\n            System.out.println(codigos.group(1));\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Extrae los números de dos códigos dentro de una frase.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "07\n23\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "07\n23\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
