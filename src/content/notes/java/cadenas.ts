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
  }
];
