# Java

## Datos compartidos

Copia de la semilla del SDD para los ejercicios de archivos. Los textos usan UTF-8 con LF.

```json
{
  "datos/productos.csv": "id,categoria,precioCentavos,stock\nP1,papeleria,1250,4\nP2,papeleria,500,0\nP3,tecnologia,3000,2\nP4,tecnologia,3000,1\nP5,hogar,0,3\n",
  "datos/movimientos.csv": "id,productoId,delta,fecha\nM1,P1,-1,2025-01-01\nM2,P2,3,2025-01-02\nM3,P3,-2,2025-01-03\nM4,P1,2,2025-01-04\n",
  "datos/etiquetas.txt": "Lápices\nCafé\n",
  "datos/muestra.bin": [
    0,
    65,
    128,
    255
  ]
}
```

## Introducción y entorno
**Clave** `introduccion`

### Definición
**Clave** `definicion`
**Definición** Java es un lenguaje de propósito general con tipos estáticos. El JDK permite compilar el código y la máquina virtual ejecuta el bytecode resultante.
**Búsqueda** Java, introducción, JDK, empezar Java, hello world, primer programa
**Para recordar** Para tus primeros programas, guarda el código como Main.java y usa un JDK.
**Ver también** `introduccion/main`, `introduccion/java-jvm-jdk-jre`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Muestra un saludo con un programa completo
**Clave** `ejemplo`
**Objetivo** Muestra un saludo con un programa completo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola, Java");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Hola, Java\n","stderr":"","status":0}

### Java, JVM, JDK y JRE
**Clave** `java-jvm-jdk-jre`
**Definición** La JVM ejecuta bytecode. Un JRE reúne la máquina virtual y bibliotecas de ejecución. Un JDK incluye esas capacidades más herramientas de desarrollo como javac.
**Búsqueda** JVM, JDK, JRE, java runtime, máquina virtual, kit de desarrollo
**Para recordar** Instala un JDK si vas a compilar. La distribución de un entorno de ejecución separado depende del proveedor.
**Ver también** `introduccion/instalacion`, `introduccion/bytecode`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.compiler/javax/tools/ToolProvider.html

#### Identifica las API de compilación y ejecución en un JDK
**Clave** `ejemplo`
**Objetivo** Identifica las API de compilación y ejecución en un JDK.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import javax.tools.ToolProvider;

public class Main {
    public static void main(String[] args) {
        System.out.println(ToolProvider.getSystemJavaCompiler() != null);
        System.out.println(Runtime.getRuntime() != null);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\ntrue\n","stderr":"","status":0}

### Instalar y verificar JDK
**Clave** `instalacion`
**Definición** El JDK instala java para iniciar la aplicación y javac para compilarla. La terminal los localiza mediante PATH.
**Búsqueda** instalar JDK, descargar Java, JAVA_HOME, PATH, java --version, javac --version
**Para recordar** Ejecuta `java --version` y `javac --version` en la misma terminal. Para seguir este curso, elige una instalación de JDK 21.
**Nota** Si tienes varias instalaciones, pon el directorio bin del JDK elegido al inicio de PATH. JAVA_HOME es la ruta al JDK que consultan algunas herramientas. Configura ambos para que correspondan al mismo JDK.
**Ver también** `introduccion/versiones`, `introduccion/java-jvm-jdk-jre`
**Referencia** https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html

#### Comprueba que la VM satisface la versión de referencia
**Clave** `ejemplo`
**Objetivo** Comprueba que la VM satisface la versión de referencia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 10.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 10
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Runtime.version().feature() >= 21);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n","stderr":"","status":0}

### Hola mundo y main
**Clave** `main`
**Definición** En el punto de entrada clásico, `public static void main(String[] args)` recibe los argumentos y comienza la ejecución.
**Búsqueda** hola mundo, main, public static void main, punto de entrada, hello world
**Para recordar** El lanzador invoca main sin crear una instancia. Los argumentos llegan como un array de cadenas.
**Ver también** `consola/argumentos`, `metodos/static`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Separa el punto de entrada del mensaje
**Clave** `ejemplo`
**Objetivo** Separa el punto de entrada del mensaje.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static String saludo() {
        return "Hola desde main";
    }

    public static void main(String[] args) {
        System.out.println(saludo());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Hola desde main\n","stderr":"","status":0}

### Compilar con javac y ejecutar con java
**Clave** `compilar-ejecutar`
**Definición** javac transforma una unidad fuente en archivos de clase. java recibe el nombre de la clase que contiene el punto de entrada.
**Búsqueda** javac, compilar Java, java Main, ejecutar clase, classpath
**Para recordar** En una carpeta de trabajo nueva, compila Main.java. Después ejecuta `java Main` desde esa carpeta.
**Nota** Para indicar explícitamente que las clases están en la carpeta actual puedes ejecutar `java -cp . Main`.
**Ver también** `introduccion/bytecode`, `introduccion/archivo-fuente`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html

#### Compila Main.java y ejecuta la clase compilada
**Clave** `ejemplo`
**Objetivo** Compila Main.java y ejecuta la clase compilada.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(12, 8));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Bytecode y archivos .class
**Clave** `bytecode`
**Definición** Un archivo .class contiene bytecode y metadatos de una clase en el formato que lee la JVM.
**Búsqueda** bytecode, archivo .class, javap, desensamblar Java, JVM
**Para recordar** Inspecciona el bytecode del ejemplo con `javap -c Main` después de compilar. Busca la instrucción que invoca println.
**Ver también** `introduccion/compilar-ejecutar`, `introduccion/java-jvm-jdk-jre`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html

#### Genera una clase y produce un resultado desde la JVM
**Clave** `ejemplo`
**Objetivo** Genera una clase y produce un resultado desde la JVM.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(4 * args.length + 6);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Ejecutar archivo fuente
**Clave** `archivo-fuente`
**Definición** Desde Java 11, `java Main.java` permite iniciar un programa desde su archivo fuente. El lanzador lo compila en memoria antes de ejecutarlo.
**Búsqueda** java Main.java, archivo fuente, source-file mode, JEP 330, ejecutar sin archivo class
**Para recordar** En una carpeta con Main.java, prueba `java Main.java` e identifica la misma salida de la receta.
**Ver también** `introduccion/compilar-ejecutar`, `introduccion/versiones`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Obtén la misma salida a partir del archivo fuente
**Clave** `ejemplo`
**Objetivo** Obtén la misma salida a partir del archivo fuente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Modo fuente");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Modo fuente\n","stderr":"","status":0}

### JShell
**Clave** `jshell`
**Definición** JShell es la consola interactiva del JDK para evaluar expresiones y probar pequeños fragmentos a partir de Java 9.
**Búsqueda** JShell, REPL, consola interactiva Java, jshell /exit
**Para recordar** En la terminal ejecuta `jshell`, escribe `int cajas = 4;` y luego `cajas * 6`. Observa el valor 24 y sal con `/exit`.
**Nota** JShell conserva las declaraciones entre entradas de una sesión. La receta muestra el mismo cálculo como programa compilable.
**Ver también** `introduccion/archivo-fuente`, `operadores/aritmeticos`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/jshell.html

#### Reproduce el cálculo en un archivo Java
**Clave** `ejemplo`
**Objetivo** Reproduce el cálculo en un archivo Java.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int cajas = 4;
        System.out.println(cajas * 6);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

### IDE y documentación de API
**Clave** `ide-api`
**Definición** El IDE ayuda a editar, compilar y depurar. La documentación de la API describe los tipos, métodos, argumentos y resultados disponibles en la biblioteca.
**Búsqueda** IDE Java, IntelliJ, VS Code, Eclipse, Java API, Javadoc
**Para recordar** Antes de usar un método sugerido por el IDE, abre su documentación y verifica qué devuelve y qué versión requiere.
**Nota** Math.floorDiv redondea hacia abajo. La división entera con / trunca hacia cero.
**Ver también** `operadores/aritmeticos`, `sintaxis/comentarios`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html#floorDiv(int,int)

#### Usa Math.floorDiv para un cociente redondeado hacia abajo
**Clave** `ejemplo`
**Objetivo** Usa Math.floorDiv para un cociente redondeado hacia abajo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.floorDiv(-7, 3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-3\n","stderr":"","status":0}

### Versiones y --release
**Clave** `versiones`
**Definición** `javac --release N` aplica las reglas del lenguaje, el formato de clase y la API pública de la versión Java N que admite ese compilador.
**Búsqueda** javac --release, versión mínima de Java, Java 8, Java 21, compatibilidad, target
**Para recordar** Elige el destino que requiere tu entorno. Prueba también en el runtime de destino cuando quieras confirmar compatibilidad de ejecución.
**Nota** Con un JDK compatible, sustituye `--release 21` por `--release 8` para este ejemplo. El formato .class depende del destino aunque el compilador instalado sea más reciente.
**Ver también** `introduccion/instalacion`, `cadenas/split-join`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html

#### Compila el mismo código con una API disponible desde Java 8
**Clave** `ejemplo`
**Objetivo** Compila el mismo código con una API disponible desde Java 8.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(String.join("-", "a", "b"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"a-b\n","stderr":"","status":0}

## Sintaxis
**Clave** `sintaxis`

### Definición
**Clave** `definicion`
**Definición** La sintaxis define cómo se escriben declaraciones, expresiones y sentencias que el compilador puede interpretar.
**Búsqueda** sintaxis Java, declaración, sentencia, expresión, bloque Java
**Para recordar** Distingue la expresión que calcula un valor, la declaración que le da nombre y la sentencia que lo usa.
**Ver también** `sintaxis/archivo-java`, `sintaxis/sentencias`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html

#### Declara un valor y muéstralo desde un bloque
**Clave** `ejemplo`
**Objetivo** Declara un valor y muéstralo desde un bloque.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int paquetes = 3 + 2;
        System.out.println(paquetes);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### Estructura de un archivo .java
**Clave** `archivo-java`
**Definición** Un archivo fuente puede tener declaración de paquete, imports y tipos de nivel superior. El nombre del archivo coincide con el tipo público que contiene.
**Búsqueda** archivo .java, public class, imports, unidad de compilación, nombre de archivo
**Para recordar** Guarda `public class Main` en Main.java. Escribe los imports antes de la declaración de clase.
**Ver también** `introduccion/main`, `sintaxis/convenciones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.3

#### Importa una clase y declara dos tipos en un archivo
**Clave** `ejemplo`
**Objetivo** Importa una clase y declara dos tipos en un archivo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        System.out.println(Arrays.toString(Lote.medidas()));
    }
}

class Lote {
    static int[] medidas() {
        return new int[]{2, 5};
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[2, 5]\n","stderr":"","status":0}

### Identificadores y palabras reservadas
**Clave** `identificadores`
**Definición** Los identificadores nombran entidades como variables y clases. Java distingue mayúsculas y minúsculas y reserva palabras que forman su gramática.
**Búsqueda** identificadores Java, keywords, palabras reservadas, nombres válidos, Unicode
**Para recordar** Elige nombres claros y evita palabras reservadas como class, int y return. Una letra Unicode puede formar parte de un identificador.
**Nota** La variable Total existe solo para mostrar la diferencia de mayúsculas. En código normal, usa nombres que se distingan por sus palabras.
**Ver también** `sintaxis/convenciones`, `tipos-variables/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.8

#### Usa nombres Unicode y observa que las mayúsculas distinguen nombres
**Clave** `ejemplo`
**Objetivo** Usa nombres Unicode y observa que las mayúsculas distinguen nombres.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int año = 21;
        int total = 5;
        int Total = 8;
        System.out.println(año + total + Total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"34\n","stderr":"","status":0}

### Comentarios y Javadoc
**Clave** `comentarios`
**Definición** Java tiene comentarios de línea y de bloque. Las herramientas de Javadoc procesan los comentarios de documentación que acompañan a declaraciones.
**Búsqueda** comentarios Java, //, /* */, /** */, Javadoc, @param, @return
**Para recordar** Documenta lo que promete el método. Usa `@param` y `@return` cuando aporten contexto.
**Nota** Genera la documentación del ejemplo con `javadoc -d docs Main.java`.
**Ver también** `introduccion/ide-api`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html

#### Documenta un cálculo y ejecútalo
**Clave** `ejemplo`
**Objetivo** Documenta un cálculo y ejecútalo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    /**
     * Calcula el número de unidades de un pedido.
     * @param cajas número de cajas
     * @return unidades en cajas de seis
     */
    public static int unidades(int cajas) {
        return cajas * 6;
    }

    public static void main(String[] args) {
        System.out.println(unidades(4)); // Cuatro cajas
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

### Sentencias, bloques y separadores
**Clave** `sentencias`
**Definición** Una sentencia describe un paso. Un bloque delimitado por llaves agrupa declaraciones y sentencias y define un ámbito.
**Búsqueda** sentencia Java, bloque, llaves, separadores, punto y coma
**Para recordar** Termina declaraciones locales y asignaciones con punto y coma. Las llaves marcan el final de un bloque.
**Ver también** `tipos-variables/ambito`, `operadores/asignacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.2

#### Usa una variable temporal dentro de un bloque
**Clave** `ejemplo`
**Objetivo** Usa una variable temporal dentro de un bloque.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 1;
        {
            int adicional = 4;
            total += adicional;
        }
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### Convenciones de nombres
**Clave** `convenciones`
**Definición** Los nombres de clases suelen usar UpperCamelCase. Variables y métodos usan lowerCamelCase y las constantes habituales se escriben en mayúsculas con guiones bajos.
**Búsqueda** convenciones Java, camelCase, UpperCamelCase, nombres constantes
**Para recordar** Usa nombres que expliquen su función, como `calcularTotal` o `UNIDADES_POR_CAJA`.
**Ver también** `tipos-variables/final`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.1

#### Distingue por el nombre una constante, un método y una variable
**Clave** `ejemplo`
**Objetivo** Distingue por el nombre una constante, un método y una variable.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static final int UNIDADES_POR_CAJA = 6;

    static int calcularTotal(int cajas) {
        return cajas * UNIDADES_POR_CAJA;
    }

    public static void main(String[] args) {
        int totalUnidades = calcularTotal(4);
        System.out.println(totalUnidades);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

## Tipos y variables
**Clave** `tipos-variables`

### Definición
**Clave** `definicion`
**Definición** El tipo de una variable determina qué valores puede guardar y qué operaciones admite el compilador.
**Búsqueda** tipos y variables Java, tipado estático, tipos de datos, variable primitiva, referencia
**Para recordar** Un primitivo guarda un valor. Una variable de referencia guarda una referencia a un objeto o null.
**Ver también** `tipos-variables/primitivos`, `tipos-variables/referencias-null`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Declara un número y una referencia a texto
**Clave** `ejemplo`
**Objetivo** Declara un número y una referencia a texto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int cantidad = 4;
        String producto = "lápices";
        System.out.println(cantidad + " " + producto);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4 lápices\n","stderr":"","status":0}

### Tipos primitivos
**Clave** `primitivos`
**Definición** Los ocho tipos primitivos son byte, short, int, long, float, double, char y boolean. Los enteros con signo tienen rangos fijos.
**Búsqueda** primitivos Java, byte, short, int, long, float, double, char, boolean
**Para recordar** Usa int para enteros habituales y long si el rango lo exige. El tipo del cálculo importa antes de guardar el resultado.
**Ver también** `tipos-variables/literales`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Multiplica con long y observa el rango de byte
**Clave** `ejemplo`
**Objetivo** Multiplica con long y observa el rango de byte.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        byte minimo = Byte.MIN_VALUE;
        long unidades = 50_000L * 50_000;
        double promedio = unidades / 4.0;
        System.out.println(minimo);
        System.out.println(unidades);
        System.out.println((long) promedio);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-128\n2500000000\n625000000\n","stderr":"","status":0}

### Literales numéricos
**Clave** `literales`
**Definición** Los literales representan valores escritos en el código. Java ofrece bases decimal, binaria, octal y hexadecimal para enteros.
**Búsqueda** literales Java, binario, hexadecimal, octal, sufijo L, sufijo F
**Para recordar** Usa 0b para binario, 0x para hexadecimal y L para long. Agrupa dígitos con _ dentro del literal.
**Nota** Un cero inicial marca un entero octal, salvo los prefijos de otras bases. Los literales decimales con punto son double de forma predeterminada.
**Ver también** `tipos-variables/primitivos`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10

#### Suma literales de distintas bases y formatos
**Clave** `ejemplo`
**Objetivo** Suma literales de distintas bases y formatos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int binario = 0b1010;
        int hexadecimal = 0x0F;
        int octal = 010;
        long presupuesto = 10_000_000_000L;
        float mitad = 0.5F;
        System.out.println(binario + hexadecimal + octal);
        System.out.println(presupuesto);
        System.out.println(mitad);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"33\n10000000000\n0.5\n","stderr":"","status":0}

### boolean y char
**Clave** `boolean-char`
**Definición** boolean tiene los valores true y false. char almacena una unidad de código UTF-16 entre 0 y 65535.
**Búsqueda** boolean Java, char Java, true false, Unicode, UTF-16, carácter
**Para recordar** Escribe un literal char con comillas simples. Si recorres texto Unicode, decide si necesitas unidades UTF-16 o puntos de código.
**Ver también** `cadenas/longitud-caracteres`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Evalúa una condición y obtiene el valor numérico de un char
**Clave** `ejemplo`
**Objetivo** Evalúa una condición y obtiene el valor numérico de un char.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        char letra = 'A';
        boolean mayuscula = Character.isUpperCase(letra);
        System.out.println(mayuscula);
        System.out.println((int) letra);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n65\n","stderr":"","status":0}

### Tipos de referencia y null
**Clave** `referencias-null`
**Definición** Una referencia puede apuntar a un objeto o contener null. Invocar un método de instancia mediante una referencia nula provoca NullPointerException.
**Búsqueda** referencias Java, null, NullPointerException, objeto, referencia nula
**Para recordar** Comprueba que una referencia tiene valor antes de usarla cuando la ausencia sea válida.
**Ver también** `operadores/igualdad`, `operadores/ternario`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Distingue un valor ausente de una cadena presente
**Clave** `ejemplo`
**Objetivo** Distingue un valor ausente de una cadena presente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String apodo = null;
        System.out.println(apodo == null ? "sin apodo" : apodo.length());
        apodo = "Ana";
        System.out.println(apodo.length());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"sin apodo\n3\n","stderr":"","status":0}

### Declaración, inicialización y asignación
**Clave** `declaracion`
**Definición** Declarar una variable le da nombre y tipo. Inicializarla le da su primer valor al declarar. Una asignación posterior guarda otro valor.
**Búsqueda** declaración Java, inicializar variable, asignación, int total
**Para recordar** Para leer una variable local, todos los caminos que lleven a la lectura deben asignarle un valor.
**Ver también** `tipos-variables/inicializacion`, `operadores/asignacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Asigna un valor después de declarar una variable local
**Clave** `ejemplo`
**Objetivo** Asigna un valor después de declarar una variable local.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int entregas;
        entregas = 4;
        System.out.println(entregas);
        entregas = 7;
        System.out.println(entregas);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n7\n","stderr":"","status":0}

### Ámbito y duración
**Clave** `ambito`
**Definición** El ámbito de una variable es la región donde se puede usar su nombre. Una variable local se crea al ejecutar su declaración.
**Búsqueda** ámbito Java, scope, duración, variable local, alcance, bloque
**Para recordar** Declara una variable en el bloque más pequeño que la necesita. Una variable declarada dentro de un bucle pertenece a esa iteración.
**Ver también** `sintaxis/sentencias`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.3

#### Crea un subtotal cada vez que se ejecuta el bloque del bucle
**Clave** `ejemplo`
**Objetivo** Crea un subtotal cada vez que se ejecuta el bloque del bucle.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 0;
        for (int cajas = 1; cajas <= 2; cajas++) {
            int subtotal = cajas * 3;
            total += subtotal;
            System.out.println(subtotal);
        }
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\n6\n9\n","stderr":"","status":0}

### final y constantes
**Clave** `final`
**Definición** Una variable final se asigna una sola vez. Si guarda una referencia, el objeto referenciado todavía puede admitir cambios.
**Búsqueda** final Java, static final, constantes, referencia final
**Para recordar** Usa static final para una constante de clase. Un array final conserva su referencia y sus elementos pueden cambiar.
**Ver también** `arrays/copia`, `sintaxis/convenciones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Modifica un elemento de un array cuya referencia es final
**Clave** `ejemplo`
**Objetivo** Modifica un elemento de un array cuya referencia es final.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        final int[] stock = {3, 8};
        stock[0] += 2;
        System.out.println(stock[0]);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

#### Observa el diagnóstico al reasignar una variable final
**Clave** `reasignacion-rechazada`
**Objetivo** Observa el diagnóstico al reasignar una variable final.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorFinal.java`
**Clase principal** `ErrorFinal`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorFinal {
    public static void main(String[] args) {
        final int cantidad;
        cantidad = 3;
        cantidad = 4;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorFinal.java
```

**Resultado esperado** {"line":5,"fragment":"compiler.err.var.might.already.be.assigned: cantidad"}

### Inferencia local var
**Clave** `var`
**Definición** Desde Java 10, var permite al compilador inferir el tipo de una variable local a partir de su inicializador.
**Búsqueda** var Java, inferencia local, JEP 286, tipo inferido
**Para recordar** Incluye un inicializador con tipo inferible. La variable conserva el tipo inferido durante su ámbito.
**Ver también** `tipos-variables/declaracion`, `cadenas/string`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.4

#### Infiere los tipos de un int y de un String
**Clave** `ejemplo`
**Objetivo** Infiere los tipos de un int y de un String.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 10.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 10
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        var cajas = 6;
        var etiqueta = "A" + cajas;
        System.out.println(etiqueta.toLowerCase(Locale.ROOT));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"a6\n","stderr":"","status":0}

### Conversiones widening y narrowing
**Clave** `conversiones`
**Definición** Una conversión widening amplía el tipo sin exigir cast en casos como int a long. Una narrowing reduce el rango o cambia la representación y suele exigir cast.
**Búsqueda** widening, narrowing, cast Java, conversión implícita, conversión explícita, truncar
**Para recordar** Un cast de double a int trunca hacia cero en valores finitos dentro del rango. Algunas conversiones widening, como long a double, pueden perder precisión.
**Ver también** `operadores/aritmeticos`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html

#### Amplía un int y trunca un double negativo
**Clave** `ejemplo`
**Objetivo** Amplía un int y trunca un double negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int pedidos = 12;
        long total = pedidos;
        int truncado = (int) -3.9;
        System.out.println(total);
        System.out.println(truncado);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n-3\n","stderr":"","status":0}

#### Observa el diagnóstico al asignar String a int
**Clave** `texto-no-es-entero`
**Objetivo** Observa el diagnóstico al asignar String a int.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorTipo.java`
**Clase principal** `ErrorTipo`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorTipo {
    public static void main(String[] args) {
        int total = "3";
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorTipo.java
```

**Resultado esperado** {"line":3,"fragment":"compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.lang.String, int)"}

### Wrappers y autoboxing
**Clave** `wrappers`
**Definición** Las clases wrapper, como Integer y Double, representan valores primitivos como objetos. Boxing y unboxing convierten entre ambos tipos.
**Búsqueda** wrapper, Integer, autoboxing, unboxing, envoltorios Java
**Para recordar** Compara valores de envoltorios con equals cuando corresponda. Desempaquetar un valor null lanza NullPointerException.
**Ver también** `tipos-variables/referencias-null`, `operadores/igualdad`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.7

#### Empaqueta un entero y recupéralo como primitivo
**Clave** `ejemplo`
**Objetivo** Empaqueta un entero y recupéralo como primitivo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        Integer pendiente = 42;
        int completados = pendiente;
        System.out.println(completados + 1);
        System.out.println(Integer.valueOf(42).equals(pendiente));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"43\ntrue\n","stderr":"","status":0}

### Valores por defecto y asignación definida
**Clave** `inicializacion`
**Definición** Los campos y los elementos de arrays reciben un valor por defecto. El compilador exige asignación definida antes de leer una variable local.
**Búsqueda** asignación definida, definite assignment, variable sin inicializar, valores por defecto Java
**Para recordar** Inicializa las variables locales antes de leerlas. Los campos numéricos empiezan en cero y los campos de referencia en null cuando les falta inicializador.
**Ver también** `tipos-variables/declaracion`, `arrays/creacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-16.html

#### Observa el valor por defecto de campos y elementos
**Clave** `ejemplo`
**Objetivo** Observa el valor por defecto de campos y elementos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int pendientes;
    static String etiqueta;

    public static void main(String[] args) {
        System.out.println(pendientes);
        System.out.println(etiqueta == null);
        System.out.println((new boolean[1])[0]);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\ntrue\nfalse\n","stderr":"","status":0}

#### Observa el diagnóstico al leer una variable local sin asignar
**Clave** `local-sin-valor`
**Objetivo** Observa el diagnóstico al leer una variable local sin asignar.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorLocal.java`
**Clase principal** `ErrorLocal`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorLocal {
    public static void main(String[] args) {
        int total;
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorLocal.java
```

**Resultado esperado** {"line":4,"fragment":"compiler.err.var.might.not.have.been.initialized: total"}

## Operadores
**Clave** `operadores`

### Definición
**Clave** `definicion`
**Definición** Un operador combina o transforma operandos. El tipo de los operandos y la precedencia determinan cómo se calcula la expresión.
**Búsqueda** operadores Java, expresiones Java, precedencia, operands, operandos
**Para recordar** Usa paréntesis para hacer explícita la intención en expresiones que mezclan operaciones.
**Ver también** `operadores/aritmeticos`, `operadores/precedencia`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html

#### Calcula el total de varias cajas y un sobrante
**Clave** `ejemplo`
**Objetivo** Calcula el total de varias cajas y un sobrante.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 3 * 8 + 2;
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"26\n","stderr":"","status":0}

### Aritméticos y división entera
**Clave** `aritmeticos`
**Definición** Los operadores aritméticos incluyen +, -, *, / y %. Con operandos enteros, el cociente se trunca hacia cero.
**Búsqueda** división entera, resto Java, módulo, 3/2, operadores aritméticos
**Para recordar** Convierte un operando a double antes de dividir para obtener decimales. El signo de un resto distinto de cero coincide con el dividendo.
**Ver también** `tipos-variables/conversiones`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.17

#### Compara división entera, división decimal y resto negativo
**Clave** `ejemplo`
**Objetivo** Compara división entera, división decimal y resto negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(3 / 2);
        System.out.println(3 / 2.0);
        System.out.println(-7 % 3);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1\n1.5\n-1\n","stderr":"","status":0}

### Asignación y asignación compuesta
**Clave** `asignacion`
**Definición** El operador = guarda el valor de la derecha. Una asignación compuesta, como +=, aplica la operación y convierte el resultado al tipo de la variable.
**Búsqueda** asignación compuesta, +=, -=, *=, /=, %=, actualización Java
**Para recordar** Usa += para actualizar un acumulador. En tipos pequeños, esa conversión implícita puede perder información.
**Ver también** `tipos-variables/conversiones`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.26

#### Actualiza un total y observa la conversión de una suma compuesta
**Clave** `ejemplo`
**Objetivo** Actualiza un total y observa la conversión de una suma compuesta.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 10;
        total += 5;
        total *= 2;
        byte pequeño = 120;
        pequeño += 10;
        System.out.println(total);
        System.out.println(pequeño);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"30\n-126\n","stderr":"","status":0}

### Incremento y decremento
**Clave** `incremento-decremento`
**Definición** ++ y -- actualizan una variable en una unidad. La forma prefija produce el valor nuevo y la posfija produce el valor anterior.
**Búsqueda** incremento Java, decremento Java, prefijo, postfijo, ++, --
**Para recordar** Si solo actualizas un contador, escribe la operación en una sentencia separada para que se vea dónde cambia.
**Ver también** `operadores/asignacion`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html

#### Compara el valor producido por incremento posfijo y prefijo
**Clave** `ejemplo`
**Objetivo** Compara el valor producido por incremento posfijo y prefijo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int contador = 4;
        System.out.println(contador++);
        System.out.println(++contador);
        contador--;
        System.out.println(contador);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n6\n5\n","stderr":"","status":0}

### Relacionales
**Clave** `relacionales`
**Definición** <, <=, > y >= comparan magnitudes numéricas y producen un boolean.
**Búsqueda** relacionales Java, mayor que, menor que, comparación numérica, intervalo
**Para recordar** Comprueba los dos extremos de un intervalo con dos comparaciones unidas por &&.
**Ver también** `operadores/logicos`, `condicionales/if`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.20

#### Comprueba si una temperatura pertenece a un intervalo
**Clave** `ejemplo`
**Objetivo** Comprueba si una temperatura pertenece a un intervalo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int grados = 18;
        System.out.println(grados < 18);
        System.out.println(grados >= 18 && grados <= 24);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n","stderr":"","status":0}

### Igualdad == y !=
**Clave** `igualdad`
**Definición** Los operadores == y != comprueban igualdad o desigualdad. Entre referencias, comparan identidad y admiten la comparación con null.
**Búsqueda** igualdad Java, desigualdad, !=, igualdad de primitivos, identidad de objetos
**Para recordar** Usa la comparación de contenido que corresponda al tipo. Para String, llama a equals.
**Ver también** `cadenas/equals`, `tipos-variables/referencias-null`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21

#### Compara dos valores primitivos y una referencia nula
**Clave** `ejemplo`
**Objetivo** Compara dos valores primitivos y una referencia nula.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int esperadas = 5;
        int recibidas = 2 + 3;
        String pendiente = null;
        System.out.println(esperadas == recibidas);
        System.out.println(recibidas != 4);
        System.out.println(pendiente == null);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\ntrue\ntrue\n","stderr":"","status":0}

### Lógicos y cortocircuito
**Clave** `logicos`
**Definición** && y || evalúan de izquierda a derecha. Si el primer boolean determina el resultado, omiten el operando derecho. ! invierte un boolean.
**Búsqueda** cortocircuito Java, short-circuit, operadores lógicos, &&, ||, boolean
**Para recordar** Pon a la izquierda la comprobación que hace segura la de la derecha.
**Nota** & y | también admiten boolean, pero evalúan ambos operandos.
**Ver también** `operadores/bits`, `condicionales/if`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.23

#### Evita dividir por cero mediante cortocircuito
**Clave** `ejemplo`
**Objetivo** Evita dividir por cero mediante cortocircuito.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int divisor = 0;
        System.out.println(false && (1 / divisor > 0));
        System.out.println(divisor == 0 || 1 / divisor > 0);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n","stderr":"","status":0}

### Bit a bit y desplazamientos
**Clave** `bits`
**Definición** Con enteros, &, |, ^ y ~ operan sobre bits. << desplaza a la izquierda, >> conserva el signo y >>> rellena con ceros por la izquierda.
**Búsqueda** bit a bit Java, bitwise, máscaras, shift, <<, >>, >>>, XOR
**Para recordar** Usa una máscara con & para comprobar una bandera. Agrupa el resultado antes de compararlo.
**Ver también** `tipos-variables/literales`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.19

#### Activa una bandera y compara desplazamientos a la derecha
**Clave** `ejemplo`
**Objetivo** Activa una bandera y compara desplazamientos a la derecha.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int lectura = 1 << 0;
        int escritura = 1 << 1;
        int permisos = lectura | escritura;
        System.out.println((permisos & escritura) != 0);
        System.out.println(-8 >> 1);
        System.out.println(-8 >>> 1);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n-4\n2147483644\n","stderr":"","status":0}

### Operador ternario ?:
**Clave** `ternario`
**Definición** El operador condicional ?: produce un valor. Evalúa la condición y después una sola de las dos expresiones alternativas.
**Búsqueda** ternario Java, operador condicional, ?, alternativa, if en expresión
**Para recordar** Úsalo para seleccionar un valor sencillo. Un if suele leerse mejor cuando hay varias acciones por rama.
**Ver también** `condicionales/else-if`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.25

#### Elige una etiqueta según la disponibilidad
**Clave** `ejemplo`
**Objetivo** Elige una etiqueta según la disponibilidad.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int unidades = 0;
        String estado = unidades > 0 ? "disponible" : "agotado";
        System.out.println(estado);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"agotado\n","stderr":"","status":0}

### Precedencia y orden de evaluación
**Clave** `precedencia`
**Definición** La precedencia y la asociatividad determinan cómo se agrupa una expresión. Java evalúa los operandos de cada operación de izquierda a derecha.
**Búsqueda** precedencia Java, prioridad, asociatividad, orden de evaluación, paréntesis
**Para recordar** Usa paréntesis para agrupar un cálculo. Si una expresión tiene efectos laterales, sepárala en sentencias para mostrar el orden.
**Ver también** `operadores/aritmeticos`, `operadores/incremento-decremento`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.7

#### Cambia la agrupación y observa el orden de evaluación
**Clave** `ejemplo`
**Objetivo** Cambia la agrupación y observa el orden de evaluación.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int paso(int valor) {
        System.out.println("paso " + valor);
        return valor;
    }

    public static void main(String[] args) {
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println(paso(2) + paso(3) * paso(4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14\n20\npaso 2\npaso 3\npaso 4\n14\n","stderr":"","status":0}

### Overflow y precisión
**Clave** `overflow-precision`
**Definición** Si una suma int supera el rango, el resultado conserva los 32 bits bajos. double almacena aproximaciones binarias y algunas fracciones decimales pierden exactitud.
**Búsqueda** overflow Java, desbordamiento int, Integer.MAX_VALUE, coma flotante, BigDecimal, precisión
**Para recordar** Usa Math.addExact si necesitas detectar un desbordamiento. Para decimales exactos, crea BigDecimal a partir de texto.
**Ver también** `tipos-variables/primitivos`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html

#### Observa el desbordamiento y compara sumas decimales
**Clave** `ejemplo`
**Objetivo** Observa el desbordamiento y compara sumas decimales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.MAX_VALUE + 1);
        System.out.println(0.1 + 0.2);
        BigDecimal total = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-2147483648\n0.30000000000000004\n0.3\n","stderr":"","status":0}

## Entrada y salida de consola
**Clave** `consola`

### Definición
**Clave** `definicion`
**Definición** Los procesos Java tienen entrada estándar, salida estándar y salida de errores. System expone los tres canales mediante in, out y err.
**Búsqueda** consola Java, entrada estándar, salida estándar, stdin, stdout, stderr
**Para recordar** Envía resultados a System.out y avisos a System.err. Esto permite redirigirlos por separado.
**Nota** Escribe A17 y presiona Enter para reproducir la salida.
**Ver también** `consola/scanner`, `consola/stderr`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html

#### Recibe un dato por entrada estándar y confirma su lectura
**Clave** `ejemplo`
**Objetivo** Recibe un dato por entrada estándar y confirma su lectura.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Entrada** "A17\n"

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner entrada = new Scanner(System.in, "UTF-8")) {
            System.out.println("Pedido " + entrada.nextLine());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Pedido A17\n","stderr":"","status":0}

### System.out.print y println
**Clave** `print-println`
**Definición** print escribe sin terminar la línea. println escribe el valor seguido del separador de línea del sistema.
**Búsqueda** System.out.print, System.out.println, imprimir Java, salto de línea
**Para recordar** Combina print y println si quieres que una etiqueta y su valor queden en la misma línea.
**Ver también** `consola/printf`, `consola/stderr`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/PrintStream.html

#### Escribe dos etiquetas en líneas diferentes
**Clave** `ejemplo`
**Objetivo** Escribe dos etiquetas en líneas diferentes.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.print("Cajas ");
        System.out.println(3);
        System.out.println("Pedido completo");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Cajas 3\nPedido completo\n","stderr":"","status":0}

### printf y formato
**Clave** `printf`
**Definición** printf combina valores con especificadores de formato. Por ejemplo, %d formatea enteros, %.2f fija dos decimales y %n inserta un salto de línea.
**Búsqueda** printf Java, formatear, formato, Locale.ROOT, %.2f, %n
**Para recordar** Indica Locale.ROOT cuando la salida deba conservar el punto decimal en cualquier equipo.
**Ver también** `consola/print-println`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html

#### Imprime un precio con dos decimales
**Clave** `ejemplo`
**Objetivo** Imprime un precio con dos decimales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        System.out.printf(Locale.ROOT, "%s %d a %.2f%n", "Cajas", 3, 12.5);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Cajas 3 a 12.50\n","stderr":"","status":0}

### System.err
**Clave** `stderr`
**Definición** System.err escribe en el canal de errores, separado de la salida estándar.
**Búsqueda** System.err, stderr, errores consola, redirección Java
**Para recordar** Dirige los avisos a System.err. Si rediriges solo System.out, los avisos siguen en su canal.
**Ver también** `consola/definicion`, `consola/print-println`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html

#### Mantiene el resultado y el aviso en canales separados
**Clave** `ejemplo`
**Objetivo** Mantiene el resultado y el aviso en canales separados.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Total 18");
        System.err.println("Aviso: se usó el precio base");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Total 18\n","stderr":"Aviso: se usó el precio base\n","status":0}

### Scanner y entrada de datos
**Clave** `scanner`
**Definición** Scanner lee tokens con métodos como nextInt. nextLine devuelve lo que queda de la línea y consume su separador.
**Búsqueda** java.util.Scanner, Scanner Java, nextInt, nextLine, salto pendiente, leer consola
**Para recordar** Tras leer un token con nextInt, consume el resto de su línea antes de leer el nombre de la siguiente.
**Nota** Introduce primero 3 y después Ana Ruiz, cada valor en su propia línea. Cerrar el Scanner de este programa también cierra System.in.
**Ver también** `consola/parseo`, `consola/definicion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html

#### Lee la cantidad de la primera línea y el nombre completo de la segunda
**Clave** `ejemplo`
**Objetivo** Lee la cantidad de la primera línea y el nombre completo de la segunda.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Entrada** "3\nAna Ruiz\n"

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner entrada = new Scanner(System.in, "UTF-8")) {
            int cajas = entrada.nextInt();
            entrada.nextLine();
            String nombre = entrada.nextLine();
            System.out.println(nombre + " pidió " + cajas + " cajas");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Ana Ruiz pidió 3 cajas\n","stderr":"","status":0}

### Parseo y validación de entradas
**Clave** `parseo`
**Definición** Integer.parseInt convierte texto a int. Devuelve el número o lanza NumberFormatException si el texto o el rango son inválidos.
**Búsqueda** parseInt, NumberFormatException, validar entrada, convertir String a int
**Para recordar** Separa la conversión de las reglas de tu programa. Un entero negativo puede convertirse correctamente y quedar fuera del rango permitido.
**Ver también** `consola/scanner`, `consola/argumentos`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html#parseInt(java.lang.String)

#### Diferencia un entero válido, uno negativo y texto inválido
**Clave** `ejemplo`
**Objetivo** Diferencia un entero válido, uno negativo y texto inválido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (String texto : new String[]{" 12 ", "-3", "docena"}) {
            try {
                int cantidad = Integer.parseInt(texto.trim());
                System.out.println(cantidad >= 0 ? "cantidad " + cantidad : "fuera de rango");
            } catch (NumberFormatException error) {
                System.out.println("entero inválido");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"cantidad 12\nfuera de rango\nentero inválido\n","stderr":"","status":0}

### Argumentos String[] args
**Clave** `argumentos`
**Definición** El lanzador entrega a main los valores posteriores al nombre de la clase como elementos de String[] args.
**Búsqueda** String[] args, argumentos Java, parámetros de línea de comandos, java Main Ana 3, CLI
**Para recordar** Comprueba args.length antes de acceder a sus elementos y convierte los valores que deban ser números.
**Ver también** `introduccion/main`, `consola/parseo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Ejecuta un programa con un nombre y una cantidad
**Clave** `ejemplo`
**Objetivo** Ejecuta un programa con un nombre y una cantidad.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Argumentos** ["Ana","3"]

```java
public class Main {
    public static void main(String[] args) {
        if (args.length != 2) {
            System.err.println("Indica nombre y cantidad");
            return;
        }
        int cajas = Integer.parseInt(args[1]);
        System.out.println(args[0] + " pidió " + cajas + " cajas");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main Ana 3
```

**Resultado esperado** {"stdout":"Ana pidió 3 cajas\n","stderr":"","status":0}

## Condicionales
**Clave** `condicionales`

### Definición
**Clave** `definicion`
**Definición** Una condición booleana selecciona qué acciones ejecutar. if usa una expresión booleana y switch selecciona casos de un valor.
**Búsqueda** condicionales Java, decisiones, if else, switch, flujo de control
**Para recordar** Usa if para intervalos y condiciones combinadas. Usa switch para alternativas discretas cuando sus casos sean claros.
**Ver también** `condicionales/if`, `condicionales/switch`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Aplica un recargo cuando el pedido es urgente
**Clave** `ejemplo`
**Objetivo** Aplica un recargo cuando el pedido es urgente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        boolean urgente = true;
        int tarifa = 12;
        if (urgente) {
            tarifa += 4;
        }
        System.out.println(tarifa);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"16\n","stderr":"","status":0}

### if
**Clave** `if`
**Definición** if ejecuta su sentencia o bloque cuando la condición booleana se cumple.
**Búsqueda** if Java, condición booleana, condición verdadera
**Para recordar** Usa llaves incluso si hay una sola sentencia. La condición debe tener tipo boolean.
**Ver también** `condicionales/else-if`, `operadores/relacionales`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9

#### Aplica una bonificación solo cuando el valor supera el umbral
**Clave** `ejemplo`
**Objetivo** Aplica una bonificación solo cuando el valor supera el umbral.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int puntos = 60;
        if (puntos >= 50) {
            puntos += 10;
        }
        System.out.println(puntos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"70\n","stderr":"","status":0}

### else y else if
**Clave** `else-if`
**Definición** else agrega una alternativa a if. Una cadena else if comprueba las condiciones en orden hasta encontrar la primera verdadera.
**Búsqueda** else if, if else Java, alternativas, umbrales, ramas
**Para recordar** Ordena los umbrales para que las condiciones más amplias queden después de las más específicas.
**Ver también** `condicionales/if`, `condicionales/ejercicio-clasificacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9

#### Selecciona la primera tarifa que coincide
**Clave** `ejemplo`
**Objetivo** Selecciona la primera tarifa que coincide.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int kilos = 12;
        if (kilos >= 20) {
            System.out.println("pesado");
        } else if (kilos >= 10) {
            System.out.println("mediano");
        } else {
            System.out.println("ligero");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"mediano\n","stderr":"","status":0}

### Condiciones anidadas
**Clave** `anidadas`
**Definición** Una condición anidada se evalúa dentro de la rama de otra condición. Sirve cuando la segunda decisión depende de la primera.
**Búsqueda** if anidado, condiciones anidadas, dangling else, Java
**Para recordar** Usa llaves para mostrar a qué if corresponde cada else.
**Ver también** `condicionales/else-if`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9

#### Comprueba disponibilidad antes de elegir el tipo de envío
**Clave** `ejemplo`
**Objetivo** Comprueba disponibilidad antes de elegir el tipo de envío.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int stock = 3;
        boolean urgente = true;
        if (stock > 0) {
            if (urgente) {
                System.out.println("express");
            } else {
                System.out.println("ordinario");
            }
        } else {
            System.out.println("pendiente");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"express\n","stderr":"","status":0}

### switch statement y fall-through
**Clave** `switch`
**Definición** switch elige el punto de entrada según el selector. Con etiquetas case seguidas de dos puntos, el flujo puede continuar por el caso siguiente hasta salir del switch.
**Búsqueda** switch Java, switch statement, case, default, break, fall-through
**Para recordar** Escribe break al terminar un caso independiente. Puedes colocar juntas varias etiquetas que comparten el mismo cuerpo.
**Ver también** `condicionales/switch-expression`, `bucles/break-continue`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11

#### Comparte un cuerpo entre dos etiquetas y termina con break
**Clave** `ejemplo`
**Objetivo** Comparte un cuerpo entre dos etiquetas y termina con break.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String zona = "N";
        switch (zona) {
            case "N":
            case "S":
                System.out.println("ruta periférica");
                break;
            case "C":
                System.out.println("ruta central");
                break;
            default:
                System.out.println("zona inválida");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"ruta periférica\n","stderr":"","status":0}

### Switch expression y yield
**Clave** `switch-expression`
**Definición** Una expresión switch devuelve un valor y cubre todas las entradas posibles. Un caso con flecha puede devolver una expresión o ejecutar un bloque que entrega un valor mediante yield.
**Búsqueda** switch expression, Java 14, yield, switch flecha, exhaustividad
**Para recordar** Usa yield dentro de un bloque de una expresión switch. Con flechas, la ejecución queda en el caso elegido.
**Ver también** `condicionales/switch`, `operadores/ternario`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.28

#### Calcula una tarifa con un caso de varias sentencias
**Clave** `ejemplo`
**Objetivo** Calcula una tarifa con un caso de varias sentencias.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 14.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 14
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String servicio = "express";
        int cajas = 3;
        int precio = switch (servicio) {
            case "recogida" -> 0;
            case "express" -> {
                int base = 16;
                yield base + cajas * 2;
            }
            default -> 8;
        };
        System.out.println(precio);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"22\n","stderr":"","status":0}

### Ejercicio de clasificación
**Clave** `ejercicio-clasificacion`
**Definición** Para clasificar valores, define primero los casos inválidos, los intervalos y qué sucede en sus fronteras.
**Búsqueda** ejercicio condicionales Java, clasificación, nota, umbral, intervalos
**Para recordar** Prueba el valor inmediatamente anterior a cada umbral y el propio umbral.
**Ver también** `condicionales/else-if`, `metodos/return`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Clasifica cinco notas y comprueba los extremos de aprobación
**Clave** `ejemplo`
**Objetivo** Clasifica cinco notas y comprueba los extremos de aprobación.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static String clasificar(int nota) {
        if (nota < 0 || nota > 100) {
            return "inválida";
        }
        if (nota >= 90) {
            return "sobresaliente";
        }
        if (nota >= 60) {
            return "aprobada";
        }
        return "insuficiente";
    }

    public static void main(String[] args) {
        for (int nota : new int[]{-1, 59, 60, 89, 90, 101}) {
            System.out.println(nota + " " + clasificar(nota));
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-1 inválida\n59 insuficiente\n60 aprobada\n89 aprobada\n90 sobresaliente\n101 inválida\n","stderr":"","status":0}

## Bucles
**Clave** `bucles`

### Definición
**Clave** `definicion`
**Definición** Un bucle repite un bloque mientras una condición se cumple o quedan elementos por recorrer.
**Búsqueda** bucles Java, iteración, repetición, ciclos, loop Java
**Para recordar** Identifica qué cambia en cada vuelta y cuándo se alcanza la condición de salida.
**Ver también** `bucles/for`, `bucles/while`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Repite una operación tres veces con un contador
**Clave** `ejemplo`
**Objetivo** Repite una operación tres veces con un contador.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int caja = 1; caja <= 3; caja++) {
            System.out.println("Caja " + caja);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Caja 1\nCaja 2\nCaja 3\n","stderr":"","status":0}

### while
**Clave** `while`
**Definición** while comprueba la condición antes de ejecutar el bloque. Si la condición comienza en false, el bloque se omite.
**Búsqueda** while Java, bucle precondición, condición de salida
**Para recordar** Actualiza el dato que controla la condición dentro del bucle.
**Ver también** `bucles/do-while`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.12

#### Cuenta las divisiones necesarias para bajar a uno
**Clave** `ejemplo`
**Objetivo** Cuenta las divisiones necesarias para bajar a uno.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int piezas = 16;
        int pasos = 0;
        while (piezas > 1) {
            piezas /= 2;
            pasos++;
        }
        System.out.println(pasos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### do while
**Clave** `do-while`
**Definición** do while ejecuta primero el cuerpo y comprueba la condición después. Por eso el cuerpo se ejecuta al menos una vez.
**Búsqueda** do while Java, bucle poscondición, una iteración
**Para recordar** Escribe el punto y coma después de la condición final.
**Ver también** `bucles/while`, `sintaxis/sentencias`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.13

#### Observa una vuelta con una condición que ya es falsa
**Clave** `ejemplo`
**Objetivo** Observa una vuelta con una condición que ya es falsa.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int intentos = 0;
        do {
            intentos++;
        } while (intentos < 0);
        System.out.println(intentos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1\n","stderr":"","status":0}

### for
**Clave** `for`
**Definición** El for clásico agrupa inicialización, condición y actualización. La inicialización ocurre una vez y la actualización al final de cada vuelta que sigue el flujo normal.
**Búsqueda** for Java, bucle for, contador, for clásico, índice
**Para recordar** Al recorrer un array por índice, comienza en cero y exige i < array.length.
**Ver también** `arrays/indices`, `arrays/for-each`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14

#### Recorre posiciones válidas y muestra índice y valor
**Clave** `ejemplo`
**Objetivo** Recorre posiciones válidas y muestra índice y valor.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] pedidos = {6, 2, 8};
        for (int i = 0; i < pedidos.length; i++) {
            System.out.println(i + " " + pedidos[i]);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0 6\n1 2\n2 8\n","stderr":"","status":0}

### break y continue
**Clave** `break-continue`
**Definición** break termina el bucle. continue interrumpe la vuelta actual y pasa a la siguiente comprobación, con la actualización correspondiente en un for.
**Búsqueda** break, continue, saltar iteración, terminar bucle Java
**Para recordar** Usa continue para saltar un elemento y break para indicar que la búsqueda terminó.
**Ver también** `bucles/etiquetas`, `bucles/ejercicio-busqueda`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.15

#### Omite ceros y detén el proceso al encontrar un negativo
**Clave** `ejemplo`
**Objetivo** Omite ceros y detén el proceso al encontrar un negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int cantidad : new int[]{4, 0, 6, -1, 8}) {
            if (cantidad < 0) {
                break;
            }
            if (cantidad == 0) {
                continue;
            }
            System.out.println(cantidad);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n6\n","stderr":"","status":0}

### Etiquetas
**Clave** `etiquetas`
**Definición** Una etiqueta da nombre a una sentencia. En un bucle anidado, break seguido de la etiqueta sale de la sentencia nombrada.
**Búsqueda** break etiquetado, labeled break, continue etiqueta, bucle Java externo
**Para recordar** Pon una etiqueta descriptiva en el bucle externo si necesitas salir de varios niveles a la vez.
**Ver también** `bucles/anidados`, `bucles/break-continue`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.7

#### Encuentra el primer número negativo y sal de ambos bucles
**Clave** `ejemplo`
**Objetivo** Encuentra el primer número negativo y sal de ambos bucles.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] medidas = {{2, 3}, {5, -4}, {-2}};
        filas:
        for (int[] fila : medidas) {
            for (int medida : fila) {
                if (medida < 0) {
                    System.out.println(medida);
                    break filas;
                }
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-4\n","stderr":"","status":0}

### Bucles anidados
**Clave** `anidados`
**Definición** Un bucle anidado ejecuta su recorrido interno para cada vuelta del externo.
**Búsqueda** bucles anidados Java, doble for, filas columnas, recorrido 2D
**Para recordar** Si las filas tienen tamaños distintos, calcula el límite interior con la longitud de la fila actual.
**Ver también** `arrays/multidimensionales`, `bucles/etiquetas`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Recorre cada coordenada de un array irregular
**Clave** `ejemplo`
**Objetivo** Recorre cada coordenada de un array irregular.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] filas = {{3, 5}, {8}};
        for (int i = 0; i < filas.length; i++) {
            for (int j = 0; j < filas[i].length; j++) {
                System.out.println(i + "," + j + " " + filas[i][j]);
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0,0 3\n0,1 5\n1,0 8\n","stderr":"","status":0}

### Acumuladores y contadores
**Clave** `acumuladores`
**Definición** Un contador registra cuántas veces ocurre algo. Un acumulador combina los valores recorridos, por ejemplo con una suma.
**Búsqueda** acumulador Java, contador, suma, contar, promedio
**Para recordar** Inicializa la suma y el conteo en cero. Actualízalos únicamente cuando el dato cumple el filtro.
**Ver también** `operadores/asignacion`, `arrays/for-each`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Suma y cuenta solo las cantidades positivas
**Clave** `ejemplo`
**Objetivo** Suma y cuenta solo las cantidades positivas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 0;
        int aceptadas = 0;
        for (int cantidad : new int[]{3, -2, 7, 0}) {
            if (cantidad > 0) {
                total += cantidad;
                aceptadas++;
            }
        }
        System.out.println(total);
        System.out.println(aceptadas);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"10\n2\n","stderr":"","status":0}

### Ejercicio de búsqueda
**Clave** `ejercicio-busqueda`
**Definición** Una búsqueda lineal inspecciona valores en orden y puede detenerse en la primera coincidencia.
**Búsqueda** búsqueda lineal, búsqueda secuencial, ejercicio Java, encontrar índice
**Para recordar** Devuelve un índice válido cuando encuentres el objetivo. Reserva -1 para indicar ausencia.
**Ver también** `bucles/for`, `arrays/orden-busqueda`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Encuentra la primera coincidencia y comprueba un objetivo ausente
**Clave** `ejemplo`
**Objetivo** Encuentra la primera coincidencia y comprueba un objetivo ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int indice(int[] lotes, int objetivo) {
        for (int i = 0; i < lotes.length; i++) {
            if (lotes[i] == objetivo) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] lotes = {8, 3, 3, 9};
        System.out.println(indice(lotes, 3));
        System.out.println(indice(lotes, 7));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1\n-1\n","stderr":"","status":0}

## Arrays
**Clave** `arrays`

### Definición
**Clave** `definicion`
**Definición** Un array es un objeto con una longitud fija y elementos del mismo tipo declarado. Cada elemento se accede por un índice entero.
**Búsqueda** array Java, arreglo, vector, longitud fija, elementos
**Para recordar** El primer índice es cero. Para cambiar la capacidad, crea otro array.
**Ver también** `arrays/creacion`, `arrays/indices`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Lee el primer elemento y la longitud del array
**Clave** `ejemplo`
**Objetivo** Lee el primer elemento y la longitud del array.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] existencias = {7, 3, 12};
        System.out.println(existencias[0]);
        System.out.println(existencias.length);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"7\n3\n","stderr":"","status":0}

### Declaración y creación
**Clave** `creacion`
**Definición** La expresión new crea un array de la longitud indicada. Una lista de inicializadores permite asignar los elementos al crearlo.
**Búsqueda** crear array Java, declarar array, new int[], inicializador, array literal
**Para recordar** new int[3] crea tres ceros. Con un inicializador, la cantidad de valores determina la longitud.
**Ver también** `tipos-variables/inicializacion`, `arrays/utilidades`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Compara un array recién reservado con uno inicializado
**Clave** `ejemplo`
**Objetivo** Compara un array recién reservado con uno inicializado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] reservadas = new int[3];
        int[] confirmadas = {2, 5, 8};
        reservadas[1] = confirmadas[0];
        System.out.println(Arrays.toString(reservadas));
        System.out.println(Arrays.toString(confirmadas));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[0, 2, 0]\n[2, 5, 8]\n","stderr":"","status":0}

### Índices y length
**Clave** `indices`
**Definición** Los índices válidos de un array no vacío van desde cero hasta length - 1. length es un campo del array.
**Búsqueda** índice array, array.length, primer elemento, último elemento, longitud
**Para recordar** Antes de leer el último elemento comprueba que length sea mayor que cero.
**Ver también** `arrays/limites`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Accede a los extremos únicamente cuando existen
**Clave** `ejemplo`
**Objetivo** Accede a los extremos únicamente cuando existen.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int[] fila : new int[][]{{4, 8, 12}, {}}) {
            if (fila.length > 0) {
                System.out.println(fila[0] + " y " + fila[fila.length - 1]);
            } else {
                System.out.println("fila vacía");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4 y 12\nfila vacía\n","stderr":"","status":0}

### Enhanced for
**Clave** `for-each`
**Definición** El for mejorado recorre valores de un array o de un Iterable. En un array sigue el orden de los índices.
**Búsqueda** foreach, for-each, enhanced for, for mejorado, recorrer array Java
**Para recordar** Usa el for clásico si necesitas escribir en una posición concreta. La variable de iteración recibe el valor del elemento.
**Ver también** `bucles/for`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.2

#### Suma elementos con for mejorado y conserva los valores del array
**Clave** `ejemplo`
**Objetivo** Suma elementos con for mejorado y conserva los valores del array.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] pedidos = {3, 5, 7};
        int total = 0;
        for (int cantidad : pedidos) {
            total += cantidad;
            cantidad = 0;
        }
        System.out.println(total);
        System.out.println(pedidos[0]);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"15\n3\n","stderr":"","status":0}

### Arrays multidimensionales e irregulares
**Clave** `multidimensionales`
**Definición** Un array multidimensional contiene referencias a otros arrays. Las filas pueden tener diferentes longitudes y una fila puede ser null.
**Búsqueda** matriz Java, array multidimensional, jagged array, array irregular, int[][]
**Para recordar** Usa la longitud de la fila actual. Si alguna fila puede faltar, comprueba su referencia antes de recorrerla.
**Ver también** `bucles/anidados`, `arrays/ejercicio-matriz`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Muestra las longitudes de una matriz irregular
**Clave** `ejemplo`
**Objetivo** Muestra las longitudes de una matriz irregular.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] entregas = {{2, 5}, {}, {8}};
        for (int[] fila : entregas) {
            System.out.println(fila.length);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n0\n1\n","stderr":"","status":0}

### Copia y aliasing
**Clave** `copia`
**Definición** Asignar una variable de array a otra copia la referencia y ambas señalan el mismo array. Arrays.copyOf crea un array nuevo.
**Búsqueda** copiar array, Arrays.copyOf, aliasing Java, copia superficial, referencia compartida
**Para recordar** Para arrays de referencias, la copia es superficial. Si el elemento es una fila mutable, ambas copias pueden compartirla.
**Ver también** `metodos/paso-por-valor`, `arrays/utilidades`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html

#### Contrasta el alias de un array con una copia
**Clave** `ejemplo`
**Objetivo** Contrasta el alias de un array con una copia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] origen = {4, 9};
        int[] alias = origen;
        int[] copia = Arrays.copyOf(origen, origen.length);
        alias[0] = 7;
        System.out.println(Arrays.toString(origen));
        System.out.println(Arrays.toString(copia));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[7, 9]\n[4, 9]\n","stderr":"","status":0}

### Arrays.sort y binarySearch
**Clave** `orden-busqueda`
**Definición** Arrays.sort ordena el array. Arrays.binarySearch busca en el orden requerido y devuelve un índice o codifica el punto de inserción.
**Búsqueda** Arrays.sort, Arrays.binarySearch, ordenar array, búsqueda binaria, punto de inserción
**Para recordar** Ordena el array antes de buscar. Si el resultado es negativo, el punto de inserción es -resultado - 1.
**Ver también** `bucles/ejercicio-busqueda`, `arrays/utilidades`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html

#### Ordena códigos y busca un valor presente y otro ausente
**Clave** `ejemplo`
**Objetivo** Ordena códigos y busca un valor presente y otro ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] codigos = {9, 3, 6};
        Arrays.sort(codigos);
        System.out.println(Arrays.toString(codigos));
        System.out.println(Arrays.binarySearch(codigos, 6));
        int resultado = Arrays.binarySearch(codigos, 7);
        System.out.println(-resultado - 1);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[3, 6, 9]\n1\n2\n","stderr":"","status":0}

### Arrays.equals y toString
**Clave** `utilidades`
**Definición** Arrays.equals compara los elementos de dos arrays. Arrays.toString devuelve su representación de una dimensión.
**Búsqueda** Arrays.equals, Arrays.toString, Arrays.deepEquals, comparar arrays, imprimir array
**Para recordar** Para arrays anidados, usa deepEquals o deepToString según el objetivo.
**Ver también** `operadores/igualdad`, `arrays/copia`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html

#### Compara dos arrays por identidad y por contenido
**Clave** `ejemplo`
**Objetivo** Compara dos arrays por identidad y por contenido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] primera = {2, 4};
        int[] segunda = {2, 4};
        System.out.println(primera == segunda);
        System.out.println(Arrays.equals(primera, segunda));
        System.out.println(Arrays.toString(segunda));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n[2, 4]\n","stderr":"","status":0}

### ArrayIndexOutOfBoundsException
**Clave** `limites`
**Definición** Leer o escribir un elemento con índice negativo o mayor o igual que length lanza ArrayIndexOutOfBoundsException al ejecutar.
**Búsqueda** ArrayIndexOutOfBoundsException, fuera de límites, array out of bounds, off by one, índice inválido
**Para recordar** La condición de un recorrido típico es i < array.length. Acceder exactamente en length ya excede el límite.
**Nota** El ejemplo captura la excepción para mostrar su clase y terminar con código de salida cero.
**Ver también** `arrays/indices`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.10.4

#### Observa el error al intentar acceder en length
**Clave** `ejemplo`
**Objetivo** Observa el error al intentar acceder en length.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] pedidos = {12, 7};
        System.out.println(pedidos[pedidos.length - 1]);
        try {
            System.out.println(pedidos[pedidos.length]);
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println(error.getClass().getSimpleName());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"7\nArrayIndexOutOfBoundsException\n","stderr":"","status":0}

### Ejercicio de matriz
**Clave** `ejercicio-matriz`
**Definición** Un subtotal por fila se obtiene recorriendo los elementos de cada fila por separado.
**Búsqueda** ejercicio matriz Java, sumar filas, matriz irregular, totales
**Para recordar** Reinicia la suma para cada fila. En una fila vacía, el subtotal es cero.
**Ver también** `arrays/multidimensionales`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Calcula subtotales de filas con diferentes longitudes
**Clave** `ejemplo`
**Objetivo** Calcula subtotales de filas con diferentes longitudes.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] pedidos = {{2, 6}, {}, {7, 1, 5}};
        for (int[] fila : pedidos) {
            int subtotal = 0;
            for (int cajas : fila) {
                subtotal += cajas;
            }
            System.out.println(subtotal);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"8\n0\n13\n","stderr":"","status":0}

## Métodos
**Clave** `metodos`

### Definición
**Clave** `definicion`
**Definición** Un método agrupa un comportamiento bajo un nombre e indica qué parámetros recibe y si devuelve un valor.
**Búsqueda** método Java, función Java, parámetros, retorno, API
**Para recordar** Extrae un método cuando puedas nombrar una tarea concreta, como calcular un subtotal.
**Ver también** `metodos/declaracion`, `metodos/modularidad`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4

#### Calcula un subtotal con un método reutilizable
**Clave** `ejemplo`
**Objetivo** Calcula un subtotal con un método reutilizable.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int subtotal(int cajas, int unidadesPorCaja) {
        return cajas * unidadesPorCaja;
    }

    public static void main(String[] args) {
        System.out.println(subtotal(4, 6));
        System.out.println(subtotal(7, 6));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n42\n","stderr":"","status":0}

### Declaración e invocación
**Clave** `declaracion`
**Definición** La declaración de un método indica su nombre, parámetros, tipo de retorno y cuerpo. La invocación llama al método con argumentos compatibles.
**Búsqueda** declarar método, invocar método Java, firma, cuerpo, llamada
**Para recordar** Escribe la invocación con paréntesis. El tipo devuelto indica cómo puedes usar el resultado.
**Ver también** `metodos/parametros`, `metodos/return`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4

#### Declara un método booleano y usa su resultado
**Clave** `ejemplo`
**Objetivo** Declara un método booleano y usa su resultado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static boolean tieneStock(int disponibles) {
        return disponibles > 0;
    }

    public static void main(String[] args) {
        System.out.println(tieneStock(4));
        System.out.println(tieneStock(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\n","stderr":"","status":0}

### Parámetros y argumentos
**Clave** `parametros`
**Definición** Un parámetro es la variable declarada por el método. Un argumento es la expresión que se evalúa en una invocación y cuyo valor recibe ese parámetro.
**Búsqueda** parámetros Java, argumentos, parámetro formal, orden de argumentos
**Para recordar** Respeta el orden y los tipos. Cuando dos parámetros tienen el mismo tipo, nombres claros ayudan a evitar intercambiarlos.
**Ver también** `metodos/paso-por-valor`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12

#### Envía dos números calculados a un método con parámetros
**Clave** `ejemplo`
**Objetivo** Envía dos números calculados a un método con parámetros.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int diferencia(int cantidadInicial, int vendidas) {
        return cantidadInicial - vendidas;
    }

    public static void main(String[] args) {
        int inicio = 7;
        System.out.println(diferencia(inicio + 1, 3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### return y void
**Clave** `return`
**Definición** return sale de un método. En un método con resultado entrega un valor compatible y en un método void puede aparecer sin expresión.
**Búsqueda** return Java, void, devolver valor, salida temprana, tipo de retorno
**Para recordar** Un método con retorno debe impedir que un camino normal termine sin un valor. Usa void cuando el método solo realiza una acción.
**Ver también** `metodos/declaracion`, `condicionales/if`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.17

#### Devuelve un total y úsalo en un método void
**Clave** `ejemplo`
**Objetivo** Devuelve un total y úsalo en un método void.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int restantes(int inicial, int vendidas) {
        return inicial - vendidas;
    }

    static void mostrarSiPositivo(int cantidad) {
        if (cantidad <= 0) {
            return;
        }
        System.out.println("Quedan " + cantidad);
    }

    public static void main(String[] args) {
        mostrarSiPositivo(restantes(9, 4));
        mostrarSiPositivo(restantes(4, 4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Quedan 5\n","stderr":"","status":0}

### Métodos static
**Clave** `static`
**Definición** Un método static pertenece a la clase. Puede invocarse mediante el nombre de la clase y se ejecuta sin un receptor de instancia.
**Búsqueda** static Java, método estático, método de clase, Math.max
**Para recordar** Llama a los métodos estáticos de otras clases con la forma Clase.metodo.
**Ver también** `introduccion/main`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.2

#### Usa un método estático propio y otro de Math
**Clave** `ejemplo`
**Objetivo** Usa un método estático propio y otro de Math.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int capacidad(int primera, int segunda) {
        return Math.max(primera, segunda);
    }

    public static void main(String[] args) {
        System.out.println(Main.capacidad(12, 8));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Paso por valor
**Clave** `paso-por-valor`
**Definición** Java pasa argumentos por valor. Al pasar una referencia, el parámetro recibe una copia que apunta al mismo objeto.
**Búsqueda** paso por valor Java, referencia por valor, mutación del objeto, aliasing parámetro
**Para recordar** Modificar el array compartido se observa en el llamador. Reasignar el parámetro deja intacta la variable que entregó la referencia.
**Ver también** `arrays/copia`, `metodos/parametros`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5

#### Modifica el array del llamador y luego reasigna el parámetro
**Clave** `ejemplo`
**Objetivo** Modifica el array del llamador y luego reasigna el parámetro.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    static void atender(int[] unidades) {
        unidades[0] += 5;
        unidades = new int[]{99};
    }

    public static void main(String[] args) {
        int[] stock = {3};
        atender(stock);
        System.out.println(Arrays.toString(stock));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[8]\n","stderr":"","status":0}

### Sobrecarga
**Clave** `sobrecarga`
**Definición** La sobrecarga permite declarar métodos con el mismo nombre y listas de parámetros diferentes. El compilador elige la firma aplicable con los tipos de compilación.
**Búsqueda** overload Java, sobrecarga, firma método, selección de sobrecarga
**Para recordar** Puedes variar la cantidad o los tipos de los parámetros. Cambiar solo el tipo de retorno produce un conflicto.
**Ver también** `metodos/parametros`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.9

#### Invoca sobrecargas con enteros y decimales
**Clave** `ejemplo`
**Objetivo** Invoca sobrecargas con enteros y decimales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static String formato(int valor) {
        return "entero " + valor;
    }

    static String formato(double valor) {
        return "decimal " + valor;
    }

    public static void main(String[] args) {
        System.out.println(formato(3));
        System.out.println(formato(3.5));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"entero 3\ndecimal 3.5\n","stderr":"","status":0}

### Varargs
**Clave** `varargs`
**Definición** Un último parámetro declarado con ... permite pasar cero o más valores compatibles. El método recibe estos valores en un array.
**Búsqueda** varargs Java, argumentos variables, int..., cantidad variable
**Para recordar** Declara como máximo un varargs y colócalo al final. Decide qué resultado corresponde a una llamada sin elementos.
**Ver también** `metodos/parametros`, `arrays/for-each`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.1

#### Suma tres valores y después comprueba una llamada sin argumentos
**Clave** `ejemplo`
**Objetivo** Suma tres valores y después comprueba una llamada sin argumentos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int sumar(int... valores) {
        int total = 0;
        for (int valor : valores) {
            total += valor;
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println(sumar(2, 5, 7));
        System.out.println(sumar());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14\n0\n","stderr":"","status":0}

### Recursividad
**Clave** `recursividad`
**Definición** Un método recursivo se llama a sí mismo con un problema más pequeño. Un caso base devuelve el resultado sin otra llamada.
**Búsqueda** recursividad Java, caso base, llamada recursiva, suma dígitos
**Para recordar** Haz que cada llamada se acerque al caso base. Usa un bucle cuando la profundidad pueda crecer con una entrada grande.
**Ver también** `metodos/return`, `bucles/while`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5

#### Suma los dígitos de un entero no negativo
**Clave** `ejemplo`
**Objetivo** Suma los dígitos de un entero no negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int sumarDigitos(int numero) {
        if (numero < 10) {
            return numero;
        }
        return numero % 10 + sumarDigitos(numero / 10);
    }

    public static void main(String[] args) {
        System.out.println(sumarDigitos(405));
        System.out.println(sumarDigitos(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"9\n0\n","stderr":"","status":0}

### Descomposición modular
**Clave** `modularidad`
**Definición** La descomposición modular divide el programa en tareas con nombres e interfaces que permiten leerlas y probarlas por separado.
**Búsqueda** modularidad Java, separar métodos, descomposición, responsabilidades
**Para recordar** Separa los cálculos de la impresión para poder comprobar el resultado del cálculo directamente.
**Ver también** `metodos/definicion`, `operadores/ternario`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4

#### Separa subtotal, envío y presentación en un cálculo de pedido
**Clave** `ejemplo`
**Objetivo** Separa subtotal, envío y presentación en un cálculo de pedido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int subtotal(int cantidad, int precio) {
        return cantidad * precio;
    }

    static int envio(int subtotal) {
        return subtotal >= 30 ? 0 : 5;
    }

    public static void main(String[] args) {
        int importe = subtotal(4, 6);
        System.out.println(importe + envio(importe));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"29\n","stderr":"","status":0}

## Cadenas de texto
**Clave** `cadenas`

### Definición
**Clave** `definicion`
**Definición** Una cadena es un objeto `String` que representa texto. Una vez creado el objeto, su contenido permanece igual.
**Búsqueda** String Java, cadenas de texto, java.lang.String, inmutabilidad, toUpperCase
**Para recordar** Guarda el valor devuelto si necesitas el texto transformado. La variable original sigue apuntando a la cadena inicial.
**Ver también** `cadenas/equals`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Transformar una cadena y conservar el original
**Clave** `conservar-original`
**Objetivo** Guarda el resultado de convertir el texto a mayúsculas y muestra ambos valores.
**Requisitos** JDK 21 de referencia. El código usa la biblioteca estándar de Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        String original = "Java";
        String mayusculas = original.toUpperCase(Locale.ROOT);
        System.out.println(original);
        System.out.println(mayusculas);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Java\nJAVA\n","stderr":"","status":0}

### String e inmutabilidad
**Clave** `string`
**Definición** Una vez creada, una instancia de String conserva su contenido. Las operaciones que producen texto devuelven un valor que puedes asignar a una variable.
**Búsqueda** inmutabilidad String, String Java, referencia String, cambiar texto
**Para recordar** Reasignar una variable de tipo String cambia a qué cadena apunta esa variable. Otras referencias siguen apuntando a la cadena anterior.
**Ver también** `cadenas/definicion`, `cadenas/reemplazo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Conserva un alias al reasignar una variable de texto
**Clave** `ejemplo`
**Objetivo** Conserva un alias al reasignar una variable de texto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String estado = "nuevo";
        String anterior = estado;
        estado = estado.replace("nuevo", "enviado");
        System.out.println(anterior);
        System.out.println(estado);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"nuevo\nenviado\n","stderr":"","status":0}

### Concatenación
**Clave** `concatenacion`
**Definición** Cuando uno de los operandos de + es String, Java convierte el otro a texto y concatena. La agrupación de + es de izquierda a derecha.
**Búsqueda** concatenar Java, concatenación String, operador + con String, unir texto
**Para recordar** Usa paréntesis para calcular una suma antes de incorporarla a una cadena.
**Ver también** `operadores/precedencia`, `cadenas/string-builder`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.18.1

#### Compara concatenar cifras con insertar el total de una suma
**Clave** `ejemplo`
**Objetivo** Compara concatenar cifras con insertar el total de una suma.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Total " + 2 + 3);
        System.out.println("Total " + (2 + 3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Total 23\nTotal 5\n","stderr":"","status":0}

### length, charAt y codePoints
**Clave** `longitud-caracteres`
**Definición** length y charAt cuentan o acceden a unidades UTF-16. codePoints recorre valores de código Unicode y combina los pares sustitutos válidos.
**Búsqueda** String.length, charAt, codePoints, Unicode Java, UTF-16, puntos de código
**Para recordar** Un punto de código puede ocupar dos posiciones de char. Si necesitas contar lo que una persona percibe como un carácter, considera también los grupos de grafemas.
**Ver también** `tipos-variables/boolean-char`, `cadenas/substring`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Compara unidades UTF-16 y puntos de código en texto con un símbolo suplementario
**Clave** `ejemplo`
**Objetivo** Compara unidades UTF-16 y puntos de código en texto con un símbolo suplementario.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String texto = "A🦫";
        System.out.println(texto.length());
        System.out.println(texto.charAt(0));
        System.out.println(texto.codePoints().count());
        System.out.println(texto.codePointAt(1));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\nA\n2\n129451\n","stderr":"","status":0}

### equals y equalsIgnoreCase
**Clave** `equals`
**Definición** `String.equals(Object)` compara el contenido. `equalsIgnoreCase(String)` compara las cadenas sin distinguir mayúsculas y minúsculas según las reglas del método.
**Búsqueda** String.equals, equals, equalsIgnoreCase, comparar cadenas, ==, identidad, igualdad por contenido
**Para recordar** Usa `equals` para comprobar el contenido de dos cadenas. Entre referencias, `==` comprueba si ambas apuntan al mismo objeto.
**Nota** El ejemplo crea dos instancias para que la diferencia sea observable. Si el receptor puede ser `null`, usa `Objects.equals(a, b)` para comparar contenido sin llamar a un método sobre esa referencia. Para comparaciones lingüísticas usa `Collator` con la configuración regional correspondiente.
**Ver también** `cadenas/definicion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21.3

#### Identidad frente a contenido
**Clave** `identidad-contenido`
**Objetivo** Compara dos instancias distintas que contienen el mismo texto.
**Requisitos** JDK 21 de referencia. El código usa la biblioteca estándar de Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String primera = new String("Java");
        String segunda = new String("Java");
        System.out.println(primera == segunda);
        System.out.println(primera.equals(segunda));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n","stderr":"","status":0}

### compareTo
**Clave** `compare-to`
**Definición** String.compareTo compara cadenas en orden lexicográfico según sus unidades UTF-16. Devuelve un número negativo, cero o uno positivo.
**Búsqueda** compareTo Java, orden lexicográfico, comparar cadenas por orden, Collator
**Para recordar** Comprueba el signo, porque el resultado puede tener cualquier magnitud. Usa Collator si necesitas orden lingüístico.
**Ver también** `cadenas/equals`, `arrays/orden-busqueda`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Compara dos códigos y comprueba cuándo coinciden
**Clave** `ejemplo`
**Objetivo** Compara dos códigos y comprueba cuándo coinciden.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.signum("L12".compareTo("L2")));
        System.out.println("L2".compareTo("L2"));
        System.out.println(Integer.signum("L2".compareTo("L12")));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-1\n0\n1\n","stderr":"","status":0}

### substring
**Clave** `substring`
**Definición** substring obtiene una parte de la cadena. Incluye el índice inicial y excluye el final.
**Búsqueda** substring Java, subcadena, segmento, rango cadena, índice final excluido
**Para recordar** Verifica que 0 <= inicio <= fin <= length. Igualar inicio y fin devuelve la cadena vacía.
**Ver también** `cadenas/longitud-caracteres`, `cadenas/busqueda`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Separa el código y el número de una referencia
**Clave** `ejemplo`
**Objetivo** Separa el código y el número de una referencia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String referencia = "MX-007";
        System.out.println(referencia.substring(0, 2));
        System.out.println(referencia.substring(3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"MX\n007\n","stderr":"","status":0}

### indexOf y contains
**Clave** `busqueda`
**Definición** indexOf encuentra la primera posición y devuelve -1 si el texto está ausente. contains indica si existe sin devolver la posición.
**Búsqueda** indexOf, contains, buscar en String, texto contiene, primera aparición Java
**Para recordar** Usa indexOf cuando necesites cortar a partir de una coincidencia. Comprueba -1 antes de usar el índice.
**Ver también** `cadenas/substring`, `cadenas/prefijo-sufijo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Localiza el separador y comprueba un texto ausente
**Clave** `ejemplo`
**Objetivo** Localiza el separador y comprueba un texto ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String pedido = "MX:008";
        System.out.println(pedido.indexOf(":"));
        System.out.println(pedido.indexOf("/"));
        System.out.println(pedido.contains("008"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n-1\ntrue\n","stderr":"","status":0}

### startsWith y endsWith
**Clave** `prefijo-sufijo`
**Definición** startsWith comprueba el texto inicial y endsWith comprueba el texto final. Las dos comparaciones distinguen mayúsculas y minúsculas.
**Búsqueda** startsWith, endsWith, prefijo, sufijo, extensión archivo Java
**Para recordar** Incluye el punto al comprobar una extensión. Normaliza el caso con Locale.ROOT si el criterio admite mayúsculas.
**Ver también** `cadenas/equals`, `cadenas/busqueda`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Identifica el nombre de un reporte sin distinguir el caso de la extensión
**Clave** `ejemplo`
**Objetivo** Identifica el nombre de un reporte sin distinguir el caso de la extensión.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        String archivo = "reporte-enero.CSV";
        System.out.println(archivo.startsWith("reporte-"));
        System.out.println(archivo.endsWith(".csv"));
        System.out.println(archivo.toLowerCase(Locale.ROOT).endsWith(".csv"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\ntrue\n","stderr":"","status":0}

### replace y replaceAll
**Clave** `reemplazo`
**Definición** replace interpreta el texto buscado literalmente. replaceAll interpreta el primer argumento como una expresión regular y reconoce referencias a grupos en el reemplazo.
**Búsqueda** replace Java, replaceAll, reemplazo literal, reemplazar texto, regex reemplazo
**Para recordar** Para sustituir un punto literal usa replace. El patrón . de replaceAll representa casi cualquier carácter.
**Ver también** `cadenas/string`, `cadenas/regex`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Cambia puntos literales y oculta secuencias de dígitos
**Clave** `ejemplo`
**Objetivo** Cambia puntos literales y oculta secuencias de dígitos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String codigo = "MX.12.05";
        System.out.println(codigo.replace(".", "-"));
        System.out.println(codigo.replaceAll("\\d+", "#"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"MX-12-05\nMX.#.#\n","stderr":"","status":0}

### strip, trim y isBlank
**Clave** `espacios`
**Definición** trim quita unidades de código menores o iguales que U+0020 en los bordes. Desde Java 11, strip e isBlank usan la noción de espacio de Character.isWhitespace.
**Búsqueda** trim, strip, isBlank, limpiar cadena, espacios Unicode, Java 11
**Para recordar** Usa strip para recortar los espacios reconocidos por Character.isWhitespace. isBlank también devuelve true para la cadena vacía.
**Ver también** `cadenas/longitud-caracteres`, `consola/parseo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Compara trim y strip ante EM SPACE y reconoce una cadena en blanco
**Clave** `ejemplo`
**Objetivo** Compara trim y strip ante EM SPACE y reconoce una cadena en blanco.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String texto = "\u2003Java\u2003";
        System.out.println(texto.trim().length());
        System.out.println(texto.strip());
        System.out.println("\u2003\t".isBlank());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\nJava\ntrue\n","stderr":"","status":0}

### split y join
**Clave** `split-join`
**Definición** split separa una cadena usando una expresión regular. String.join une valores con un separador literal.
**Búsqueda** String.split, String.join, dividir cadena, unir cadenas, campos vacíos
**Para recordar** Si los campos vacíos al final son significativos, llama a split con un límite negativo.
**Nota** Si el delimitador contiene caracteres especiales de regex, escápalo o usa Pattern.quote. El ejemplo trabaja con texto simple delimitado por comas.
**Ver también** `cadenas/regex`, `arrays/creacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Separa una fila delimitada y conserva el último campo vacío
**Clave** `ejemplo`
**Objetivo** Separa una fila delimitada y conserva el último campo vacío.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String fila = "Ana,3,";
        String[] campos = fila.split(",", -1);
        System.out.println(campos.length);
        System.out.println(String.join("|", campos));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\nAna|3|\n","stderr":"","status":0}

### StringBuilder
**Clave** `string-builder`
**Definición** StringBuilder acumula texto mutable. append agrega contenido y toString crea un String con el contenido actual.
**Búsqueda** StringBuilder, append, toString, concatenar en bucle, texto mutable Java
**Para recordar** Usa un constructor de cadenas cuando agregues partes repetidamente y llama a toString cuando termines.
**Ver también** `cadenas/concatenacion`, `cadenas/split-join`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html

#### Construye una lista de códigos con un separador entre valores
**Clave** `ejemplo`
**Objetivo** Construye una lista de códigos con un separador entre valores.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        StringBuilder lista = new StringBuilder();
        for (int codigo : new int[]{4, 8, 15}) {
            if (lista.length() > 0) {
                lista.append(" / ");
            }
            lista.append(codigo);
        }
        System.out.println(lista.toString());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4 / 8 / 15\n","stderr":"","status":0}

### Text blocks
**Clave** `text-blocks`
**Definición** Un bloque de texto, disponible desde Java 15, escribe una cadena en varias líneas. El compilador quita la indentación incidental.
**Búsqueda** text blocks, bloques de texto Java, comillas triples, cadenas multilínea, Java 15
**Para recordar** La posición del delimitador de cierre influye en la indentación y en el salto de línea final. Verifica los espacios si el formato importa.
**Ver también** `cadenas/espacios`, `cadenas/definicion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.6

#### Conserva dos espacios relativos dentro de un bloque de texto
**Clave** `ejemplo`
**Objetivo** Conserva dos espacios relativos dentro de un bloque de texto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 15.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 15
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String reporte = """
                Pedido
                  Listo
                """;
        System.out.print(reporte);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Pedido\n  Listo\n","stderr":"","status":0}

### Pattern y Matcher
**Clave** `regex`
**Definición** Pattern compila una expresión regular. Un Matcher permite recorrer las coincidencias de un texto y extraer grupos.
**Búsqueda** regex Java, expresión regular, Pattern, Matcher, find, matches, grupos
**Para recordar** Usa find para localizar partes de una cadena y matches si el patrón debe cubrirla entera. Duplica la barra invertida cuando la escribas en un literal String.
**Ver también** `cadenas/reemplazo`, `cadenas/split-join`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/regex/Matcher.html

#### Extrae los números de dos códigos dentro de una frase
**Clave** `ejemplo`
**Objetivo** Extrae los números de dos códigos dentro de una frase.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        Pattern patron = Pattern.compile("L-(\\d{2})");
        Matcher codigos = patron.matcher("L-07 y L-23");
        while (codigos.find()) {
            System.out.println(codigos.group(1));
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"07\n23\n","stderr":"","status":0}

## Clases y objetos
**Clave** `clases-objetos`

### Definición
**Clave** `definicion`
**Definición** Una clase declara los campos y comportamientos de un tipo. Una instancia reúne valores concretos de esos campos.
**Búsqueda** POO Java, programación orientada a objetos, clase, instancia, objeto
**Para recordar** Identifica qué estado pertenece a cada objeto y qué operación lo modifica.
**Ver también** `clases-objetos/class-new`, `clases-objetos/miembros-instancia`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html

#### Crea dos contadores y actualiza uno
**Clave** `ejemplo`
**Objetivo** Crea dos contadores y actualiza uno.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Contador {
        int total;

        void registrar() {
            total++;
        }
    }

    public static void main(String[] args) {
        Contador norte = new Contador();
        Contador sur = new Contador();
        norte.registrar();
        System.out.println(norte.total + " " + sur.total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1 0\n","stderr":"","status":0}

### class y new
**Clave** `class-new`
**Definición** class declara un tipo de referencia. Una expresión new crea una instancia e invoca el constructor seleccionado.
**Búsqueda** class Java, new Java, instanciar, crear objeto, identidad de instancia
**Para recordar** Cada new crea un objeto distinto. Puedes guardar la referencia para invocar sus métodos o acceder a sus campos permitidos.
**Ver también** `clases-objetos/constructores`, `igualdad-orden/identidad`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.9

#### Crea dos objetos de la misma clase y compara sus referencias
**Clave** `ejemplo`
**Objetivo** Crea dos objetos de la misma clase y compara sus referencias.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Caja {}

    public static void main(String[] args) {
        Caja primera = new Caja();
        Caja segunda = new Caja();
        System.out.println(primera.getClass().getSimpleName());
        System.out.println(primera == segunda);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Caja\nfalse\n","stderr":"","status":0}

### Campos y métodos de instancia
**Clave** `miembros-instancia`
**Definición** Cada instancia tiene sus propios campos de instancia. Al invocar un método de instancia, el receptor determina qué estado está disponible mediante this.
**Búsqueda** campo de instancia Java, método de instancia, instancia, receptor
**Para recordar** Accede al estado mediante métodos que expresen la operación que quieres realizar.
**Ver también** `clases-objetos/this`, `clases-objetos/encapsulacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html

#### Cambia el estado de una caja mediante un método
**Clave** `ejemplo`
**Objetivo** Cambia el estado de una caja mediante un método.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Caja {
        private int unidades;

        void agregar(int cantidad) {
            unidades += cantidad;
        }

        int unidades() {
            return unidades;
        }
    }

    public static void main(String[] args) {
        Caja caja = new Caja();
        caja.agregar(4);
        caja.agregar(2);
        System.out.println(caja.unidades());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Constructores y sobrecarga
**Clave** `constructores`
**Definición** Un constructor inicializa una instancia. Usa el nombre de la clase y carece de tipo de retorno. Puedes declarar varias firmas para crearlo con distintos argumentos.
**Búsqueda** constructor Java, sobrecarga de constructores, constructor sin argumentos, constructor por defecto
**Para recordar** El compilador aporta un constructor por defecto si la clase no declara ninguno. Declara explícitamente el constructor sin argumentos si también ofreces otros.
**Ver también** `clases-objetos/this`, `metodos/sobrecarga`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.8

#### Crea un lote vacío y otro con un saldo inicial
**Clave** `ejemplo`
**Objetivo** Crea un lote vacío y otro con un saldo inicial.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Lote {
        final int stock;

        Lote() {
            this(0);
        }

        Lote(int stock) {
            this.stock = stock;
        }
    }

    public static void main(String[] args) {
        System.out.println(new Lote().stock);
        System.out.println(new Lote(12).stock);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\n12\n","stderr":"","status":0}

### this y this()
**Clave** `this`
**Definición** this designa el objeto actual. Una invocación this(…) delega en otro constructor de la misma clase.
**Búsqueda** this Java, this(), delegar constructor, encadenar constructores, this.campo
**Para recordar** En Java 21, coloca this(…) como primera sentencia del constructor. Usa this.campo para distinguir un campo de un parámetro con el mismo nombre.
**Ver también** `clases-objetos/constructores`, `herencia-interfaces/extends-super`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.8.7.1

#### Reutiliza el constructor que recibe dos argumentos
**Clave** `ejemplo`
**Objetivo** Reutiliza el constructor que recibe dos argumentos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Etiqueta {
        final String codigo;
        final boolean activa;

        Etiqueta(String codigo) {
            this(codigo, true);
        }

        Etiqueta(String codigo, boolean activa) {
            this.codigo = codigo;
            this.activa = activa;
        }
    }

    public static void main(String[] args) {
        Etiqueta etiqueta = new Etiqueta("A17");
        System.out.println(etiqueta.codigo + " " + etiqueta.activa);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"A17 true\n","stderr":"","status":0}

### Encapsulación y validación
**Clave** `encapsulacion`
**Definición** La encapsulación guarda las decisiones internas de una clase detrás de un conjunto de operaciones. La validación mantiene sus invariantes al construir o actualizar un objeto.
**Búsqueda** encapsulación Java, campo private, invariantes, validación de estado, setter
**Para recordar** Valida antes de cambiar el estado. Un intento rechazado debe dejar el objeto en un estado válido.
**Ver también** `clases-objetos/acceso`, `excepciones/validacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html

#### Rechaza una reserva excesiva y conserva el inventario
**Clave** `ejemplo`
**Objetivo** Rechaza una reserva excesiva y conserva el inventario.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Inventario {
        private int stock = 5;

        void reservar(int cantidad) {
            if (cantidad <= 0 || cantidad > stock) {
                throw new IllegalArgumentException("cantidad inválida");
            }
            stock -= cantidad;
        }

        int disponibles() {
            return stock;
        }
    }

    public static void main(String[] args) {
        Inventario inventario = new Inventario();
        inventario.reservar(2);
        try {
            inventario.reservar(8);
        } catch (IllegalArgumentException error) {
            System.out.println(error.getMessage());
        }
        System.out.println(inventario.disponibles());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"cantidad inválida\n3\n","stderr":"","status":0}

### public, private, protected y package access
**Clave** `acceso`
**Definición** Los modificadores limitan el acceso a miembros. public permite acceso donde el tipo esté accesible, private lo limita al tipo superior que los contiene y omitir el modificador da acceso de paquete.
**Búsqueda** modificadores de acceso Java, public, private, protected, package access, package-private
**Para recordar** Elige el menor acceso necesario. En otro paquete, un miembro protected de instancia tiene restricciones sobre el código de subclase que lo usa y el tipo de su receptor.
**Nota** Las clases del ejemplo comparten el paquete sin nombre. Envio accede al campo protected heredado. Main usa la operación pública para leer el campo privado.
**Ver también** `clases-objetos/encapsulacion`, `herencia-interfaces/extends-super`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6

#### Lee una etiqueta mediante su API y accede a miembros del mismo paquete
**Clave** `ejemplo`
**Objetivo** Lee una etiqueta mediante su API y accede a miembros del mismo paquete.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(new Paquete().etiqueta());
        System.out.println(new Paquete().prefijo);
        System.out.println(new Envio().codigo());
    }
}

class Paquete {
    private final String etiqueta = "L-4";
    final String prefijo = "L";
    protected final int numero = 4;

    public String etiqueta() {
        return etiqueta;
    }
}

class Envio extends Paquete {
    int codigo() {
        return numero;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"L-4\nL\n4\n","stderr":"","status":0}

### Miembros static y final
**Clave** `miembros-static-final`
**Definición** Un campo static pertenece a la clase. Un campo final recibe un valor una vez. Una constante de compilación usa un tipo primitivo o String y una expresión constante.
**Búsqueda** campo static, static final, miembro de clase Java, constante, campo compartido
**Para recordar** Accede a los miembros estáticos con el nombre de la clase. Una referencia static final puede señalar un objeto mutable.
**Ver también** `tipos-variables/final`, `clases-objetos/inicializacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.3.1

#### Consulta el límite de la clase y un contador compartido
**Clave** `ejemplo`
**Objetivo** Consulta el límite de la clase y un contador compartido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Paquete {
        static final int LIMITE = 8;
        static int creados;

        Paquete() {
            creados++;
        }
    }

    public static void main(String[] args) {
        new Paquete();
        new Paquete();
        System.out.println(Paquete.LIMITE);
        System.out.println(Paquete.creados);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"8\n2\n","stderr":"","status":0}

### Inicialización de clases e instancias
**Clave** `inicializacion`
**Definición** La inicialización estática de una clase ejecuta sus inicializadores estáticos una vez por clase cargada. Al crear una instancia se ejecutan sus inicializadores de instancia y el constructor según el orden de construcción.
**Búsqueda** inicialización Java, static initializer, bloque de inicialización, orden constructor
**Para recordar** Evita efectos laterales difíciles de seguir en inicializadores. En una construcción habitual, la superclase se inicializa antes de los campos de instancia de la subclase.
**Ver también** `clases-objetos/constructores`, `clases-objetos/miembros-static-final`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html

#### Observa la inicialización de clase y de dos instancias
**Clave** `ejemplo`
**Objetivo** Observa la inicialización de clase y de dos instancias.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Pedido {
        static {
            System.out.println("clase");
        }

        {
            System.out.println("instancia");
        }

        Pedido() {
            System.out.println("constructor");
        }
    }

    public static void main(String[] args) {
        new Pedido();
        new Pedido();
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"clase\ninstancia\nconstructor\ninstancia\nconstructor\n","stderr":"","status":0}

### Composición y delegación
**Clave** `composicion`
**Definición** La composición incorpora un colaborador como campo. La delegación encomienda parte de una operación a ese objeto.
**Búsqueda** composición Java, delegación, colaboración, has-a, inyección por constructor
**Para recordar** Usa composición si tu clase usa una capacidad de otro objeto. Haz explícito el colaborador que necesita.
**Ver también** `herencia-interfaces/polimorfismo`, `clases-objetos/encapsulacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html

#### Delega el cálculo del envío a un objeto de tarifa
**Clave** `ejemplo`
**Objetivo** Delega el cálculo del envío a un objeto de tarifa.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Tarifa {
        final int porCaja;

        Tarifa(int porCaja) {
            this.porCaja = porCaja;
        }

        int envio(int cajas) {
            return porCaja * cajas;
        }
    }

    static class Pedido {
        private final Tarifa tarifa;

        Pedido(Tarifa tarifa) {
            this.tarifa = tarifa;
        }

        int total(int mercancia, int cajas) {
            return mercancia + tarifa.envio(cajas);
        }
    }

    public static void main(String[] args) {
        Pedido pedido = new Pedido(new Tarifa(3));
        System.out.println(pedido.total(20, 4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"32\n","stderr":"","status":0}

### Clases anidadas, internas, locales y anónimas
**Clave** `clases-anidadas`
**Definición** Una clase anidada está declarada dentro de otra. Una clase miembro static carece de una instancia exterior implícita. Una clase interna miembro puede usar su objeto exterior.
**Búsqueda** clase anidada Java, nested class, inner class, clase local, clase anónima
**Para recordar** Declara static si el tipo no necesita el receptor exterior. Usa una clase local dentro de un bloque y una clase anónima para una implementación sin nombre.
**Ver también** `clases-objetos/miembros-instancia`, `herencia-interfaces/interfaces`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.3

#### Crea una instancia anidada, una interna, una local y una anónima
**Clave** `ejemplo`
**Objetivo** Crea una instancia anidada, una interna, una local y una anónima.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Pedido {
        private final int numero = 7;

        static class Codigo {
            String prefijo() {
                return "P";
            }
        }

        class Recibo {
            String folio() {
                return new Codigo().prefijo() + "-" + numero;
            }
        }
    }

    public static void main(String[] args) {
        Pedido pedido = new Pedido();
        System.out.println(new Pedido.Codigo().prefijo());
        System.out.println(pedido.new Recibo().folio());
        class Etiqueta {
            String texto() {
                return "paquetería";
            }
        }
        System.out.println(new Etiqueta().texto());
        Runnable tarea = new Runnable() {
            @Override
            public void run() {
                System.out.println("enviar");
            }
        };
        tarea.run();
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"P\nP-7\npaquetería\nenviar\n","stderr":"","status":0}

### enum
**Clave** `enum`
**Definición** Un enum declara un conjunto cerrado de instancias con nombre. Cada constante puede llevar datos y el tipo puede declarar métodos.
**Búsqueda** enum Java, enumeración, values, valueOf, ordinal, constante enum
**Para recordar** Usa el nombre o un código explícito para persistir una constante. ordinal cambia al reordenar las declaraciones.
**Ver también** `condicionales/switch`, `clases-objetos/constructores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.9

#### Consulta el código de cada estado del pedido
**Clave** `ejemplo`
**Objetivo** Consulta el código de cada estado del pedido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    enum Estado {
        PENDIENTE("P"), ENVIADO("E");

        final String codigo;

        Estado(String codigo) {
            this.codigo = codigo;
        }
    }

    public static void main(String[] args) {
        for (Estado estado : Estado.values()) {
            System.out.println(estado.name() + " " + estado.codigo);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"PENDIENTE P\nENVIADO E\n","stderr":"","status":0}

### record
**Clave** `record`
**Definición** Un record declara componentes y obtiene un constructor canónico, accesores, equals, hashCode y toString. Un constructor compacto puede validar o normalizar los parámetros.
**Búsqueda** record Java, constructor compacto, constructor canónico, componente, Java 16
**Para recordar** Los campos de un record son finales. Haz una copia defensiva cuando un componente sea mutable.
**Ver también** `clases-objetos/inmutabilidad`, `igualdad-orden/equals-hashcode`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.10

#### Normaliza un código en el constructor compacto y compara dos valores
**Clave** `ejemplo`
**Objetivo** Normaliza un código en el constructor compacto y compara dos valores.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 16.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 16
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    record Codigo(String valor) {
        Codigo {
            valor = valor.strip();
            if (valor.isEmpty()) {
                throw new IllegalArgumentException("falta el código");
            }
        }
    }

    public static void main(String[] args) {
        Codigo primero = new Codigo(" L7 ");
        Codigo segundo = new Codigo("L7");
        System.out.println(primero.valor());
        System.out.println(primero.equals(segundo));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"L7\ntrue\n","stderr":"","status":0}

### Inmutabilidad y copia defensiva
**Clave** `inmutabilidad`
**Definición** Un objeto inmutable conserva su estado después de construirse. Una copia defensiva evita que referencias externas modifiquen su estado interno.
**Búsqueda** inmutabilidad Java, copia defensiva, objeto inmutable, defensive copy
**Para recordar** Copia al recibir y al devolver datos mutables. Si los elementos también pueden cambiar, evalúa si necesitas copiarlos.
**Ver también** `arrays/copia`, `clases-objetos/record`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html

#### Aísla un inventario de cambios en los arrays de entrada y salida
**Clave** `ejemplo`
**Objetivo** Aísla un inventario de cambios en los arrays de entrada y salida.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    static final class Inventario {
        private final int[] datos;

        Inventario(int[] cantidades) {
            datos = cantidades.clone();
        }

        int[] cantidades() {
            return datos.clone();
        }
    }

    public static void main(String[] args) {
        int[] origen = {3, 5};
        Inventario inventario = new Inventario(origen);
        origen[0] = 99;
        int[] consulta = inventario.cantidades();
        consulta[1] = 88;
        System.out.println(Arrays.toString(inventario.cantidades()));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[3, 5]\n","stderr":"","status":0}

## Herencia e interfaces
**Clave** `herencia-interfaces`

### Definición
**Clave** `definicion`
**Definición** La herencia establece una relación entre una clase y su superclase. Una interfaz permite que tipos distintos compartan un contrato.
**Búsqueda** herencia Java, interfaz Java, subclase, contrato, supertipo
**Para recordar** Diseña el contrato alrededor de operaciones que todos sus implementadores puedan cumplir.
**Ver también** `herencia-interfaces/interfaces`, `herencia-interfaces/polimorfismo`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html

#### Usa una referencia de interfaz para consultar una capacidad
**Clave** `ejemplo`
**Objetivo** Usa una referencia de interfaz para consultar una capacidad.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    interface Medible {
        int capacidad();
    }

    static class Bolsa implements Medible {
        @Override
        public int capacidad() {
            return 6;
        }
    }

    public static void main(String[] args) {
        Medible bolsa = new Bolsa();
        System.out.println(bolsa.capacidad());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### extends y super
**Clave** `extends-super`
**Definición** extends declara la superclase directa. super(…) invoca un constructor de esa clase y super.metodo(…) permite usar una implementación heredada.
**Búsqueda** extends Java, super Java, super(), clase base, constructor de superclase
**Para recordar** En Java 21, escribe super(…) como primera sentencia cuando necesitas pasar argumentos al constructor de la superclase.
**Ver también** `clases-objetos/constructores`, `herencia-interfaces/override`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.4

#### Inicializa la clase base y amplía su descripción
**Clave** `ejemplo`
**Objetivo** Inicializa la clase base y amplía su descripción.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Paquete {
        final String codigo;

        Paquete(String codigo) {
            this.codigo = codigo;
        }

        String descripcion() {
            return "paquete " + codigo;
        }
    }

    static class Exprés extends Paquete {
        Exprés(String codigo) {
            super(codigo);
        }

        @Override
        String descripcion() {
            return super.descripcion() + " exprés";
        }
    }

    public static void main(String[] args) {
        System.out.println(new Exprés("N3").descripcion());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"paquete N3 exprés\n","stderr":"","status":0}

### Override y despacho dinámico
**Clave** `override`
**Definición** La sobrescritura reemplaza un método de instancia heredable. El despacho dinámico usa la clase del receptor para seleccionar la implementación de la firma elegida.
**Búsqueda** despacho dinámico, override, sobrescritura, @Override, virtual Java
**Para recordar** Pon @Override al sobrescribir. La sobrecarga se resuelve con los tipos de compilación antes de decidir qué implementación de instancia se ejecuta.
**Ver también** `metodos/sobrecarga`, `herencia-interfaces/polimorfismo`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.8.1

#### Contrasta una sobrecarga con la sobrescritura de un método de instancia
**Clave** `ejemplo`
**Objetivo** Contrasta una sobrecarga con la sobrescritura de un método de instancia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static void describir(Entrega entrega) {
        System.out.println("sobrecarga base");
    }

    static void describir(Express entrega) {
        System.out.println("sobrecarga express");
    }

    static class Entrega {
        String tipo() {
            return "normal";
        }
    }

    static class Express extends Entrega {
        @Override
        String tipo() {
            return "express";
        }
    }

    public static void main(String[] args) {
        Entrega entrega = new Express();
        describir(entrega);
        System.out.println(entrega.tipo());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"sobrecarga base\nexpress\n","stderr":"","status":0}

### Clases abstractas
**Clave** `abstract`
**Definición** Una clase abstracta puede compartir campos, constructores y métodos implementados. Un método abstracto declara una operación que debe completar una subclase concreta.
**Búsqueda** abstract Java, clase abstracta, método abstracto, implementación parcial
**Para recordar** Instancia una subclase concreta. Deja en la base la parte del comportamiento que todas las subclases realmente comparten.
**Ver también** `herencia-interfaces/interfaces`, `herencia-interfaces/override`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.1

#### Combina un método común con un costo implementado por la subclase
**Clave** `ejemplo`
**Objetivo** Combina un método común con un costo implementado por la subclase.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static abstract class Ruta {
        abstract int envio();

        int total(int importe) {
            return importe + envio();
        }
    }

    static class RutaFija extends Ruta {
        @Override
        int envio() {
            return 7;
        }
    }

    public static void main(String[] args) {
        System.out.println(new RutaFija().total(4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"11\n","stderr":"","status":0}

### Clases y métodos final
**Clave** `final`
**Definición** Una clase final impide subclases. Un método final impide que una subclase sobrescriba esa implementación de instancia.
**Búsqueda** clase final Java, método final, prohibir herencia, prohibir override
**Para recordar** Usa final si el diseño exige cerrar un tipo o proteger una parte concreta de su comportamiento.
**Ver también** `tipos-variables/final`, `herencia-interfaces/sealed`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.3

#### Hereda un método final en una clase que cierra la jerarquía
**Clave** `ejemplo`
**Objetivo** Hereda un método final en una clase que cierra la jerarquía.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Tarifa {
        final String moneda() {
            return "MXN";
        }
    }

    static final class TarifaLocal extends Tarifa {}

    public static void main(String[] args) {
        System.out.println(new TarifaLocal().moneda());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"MXN\n","stderr":"","status":0}

### interface e implements
**Clave** `interfaces`
**Definición** Una interfaz define un tipo que una clase puede implementar. Una clase puede implementar varias interfaces y debe proporcionar los métodos abstractos exigidos si es concreta.
**Búsqueda** interface Java, implements, implementar interfaz, contrato abstracto
**Para recordar** La implementación de un método público de interfaz también debe ser pública. Usa el tipo de interfaz al recibir un colaborador.
**Ver también** `herencia-interfaces/metodos-interface`, `herencia-interfaces/abstract`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html

#### Usa dos contratos que implementa un mismo objeto
**Clave** `ejemplo`
**Objetivo** Usa dos contratos que implementa un mismo objeto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    interface Identificable {
        String codigo();
    }

    interface Pesable {
        int kilos();
    }

    static class Paquete implements Identificable, Pesable {
        public String codigo() {
            return "P8";
        }

        public int kilos() {
            return 3;
        }
    }

    public static void main(String[] args) {
        Paquete paquete = new Paquete();
        Identificable identificado = paquete;
        Pesable pesado = paquete;
        System.out.println(identificado.codigo() + " " + pesado.kilos());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"P8 3\n","stderr":"","status":0}

### default, static y private en interfaces
**Clave** `metodos-interface`
**Definición** Una interfaz puede ofrecer métodos default de instancia, métodos static propios y métodos private auxiliares desde Java 9.
**Búsqueda** default interface, static interface, private interface, métodos de interfaz Java
**Para recordar** Invoca los estáticos con el nombre de la interfaz. Si dos defaults heredados entran en conflicto, la clase concreta debe resolverlo.
**Ver también** `herencia-interfaces/interfaces`, `herencia-interfaces/override`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.4

#### Construye una etiqueta con métodos default, estático y privado
**Clave** `ejemplo`
**Objetivo** Construye una etiqueta con métodos default, estático y privado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    interface Etiqueta {
        String codigo();

        default String texto() {
            return corchetes(codigo());
        }

        static String separador() {
            return "-";
        }

        private String corchetes(String valor) {
            return "[" + valor + "]";
        }
    }

    static class Lote implements Etiqueta {
        @Override
        public String codigo() {
            return "A7";
        }
    }

    public static void main(String[] args) {
        Etiqueta etiqueta = new Lote();
        System.out.println(etiqueta.texto());
        System.out.println(Etiqueta.separador());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[A7]\n-\n","stderr":"","status":0}

### Polimorfismo y sustitución
**Clave** `polimorfismo`
**Definición** Una variable de tipo interfaz o superclase puede referirse a objetos de distintas clases compatibles. Las llamadas de instancia usan la implementación de cada objeto.
**Búsqueda** polimorfismo Java, sustitución, Liskov, implementación intercambiable
**Para recordar** Mantén las mismas promesas para los implementadores que sustituirás entre sí. El consumidor trabaja con el contrato común.
**Ver también** `herencia-interfaces/override`, `clases-objetos/composicion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.4

#### Calcula el costo de entregas con dos políticas
**Clave** `ejemplo`
**Objetivo** Calcula el costo de entregas con dos políticas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    interface Tarifa {
        int total(int cajas);
    }

    static class Recogida implements Tarifa {
        public int total(int cajas) {
            return 0;
        }
    }

    static class Domicilio implements Tarifa {
        public int total(int cajas) {
            return cajas * 3;
        }
    }

    public static void main(String[] args) {
        Tarifa[] planes = {new Recogida(), new Domicilio()};
        for (Tarifa plan : planes) {
            System.out.println(plan.total(3));
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\n9\n","stderr":"","status":0}

### Upcast, downcast e instanceof
**Clave** `cast-instanceof`
**Definición** Un upcast cambia la vista a un supertipo. Un downcast exige que el objeto sea compatible con el tipo más específico, o lanza ClassCastException.
**Búsqueda** upcast, downcast, instanceof Java, ClassCastException, patrón de tipo
**Para recordar** Usa instanceof antes de acceder a un subtipo. Un patrón de tipo combina la comprobación con la declaración de una variable.
**Ver también** `herencia-interfaces/record-patterns`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.20.2

#### Comprueba cuáles objetos pueden tratarse como cadenas
**Clave** `ejemplo`
**Objetivo** Comprueba cuáles objetos pueden tratarse como cadenas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 16.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 16
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        Object[] datos = {"cajas", 3, null};
        for (Object dato : datos) {
            if (dato instanceof String texto) {
                System.out.println(texto.length());
            } else {
                System.out.println("otro");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\notro\notro\n","stderr":"","status":0}

### Sealed classes e interfaces
**Clave** `sealed`
**Definición** Un tipo sealed limita sus subtipos directos a los declarados o inferidos como permitidos. Una subclase permitida declara si es final, sealed o non-sealed.
**Búsqueda** sealed Java, permits, non-sealed, tipos sellados, jerarquía cerrada
**Para recordar** Usa sealed cuando el conjunto de implementaciones directas forme parte del diseño. Los records son finales y pueden implementar una interfaz sellada.
**Ver también** `herencia-interfaces/final`, `herencia-interfaces/switch-patterns`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.1.4

#### Declara una interfaz sellada y crea sus dos variantes
**Clave** `ejemplo`
**Objetivo** Declara una interfaz sellada y crea sus dos variantes.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 17.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 17
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    sealed interface Estado permits Disponible, Agotado {}

    record Disponible(int cantidad) implements Estado {}

    record Agotado() implements Estado {}

    public static void main(String[] args) {
        Estado[] estados = {new Disponible(3), new Agotado()};
        for (Estado estado : estados) {
            System.out.println(estado.getClass().getSimpleName());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Disponible\nAgotado\n","stderr":"","status":0}

### Record patterns
**Clave** `record-patterns`
**Definición** Un patrón de record comprueba el tipo y descompone sus componentes. Los patrones pueden anidarse cuando un componente es otro record.
**Búsqueda** record patterns Java, deconstrucción, destructurar record, Java 21
**Para recordar** Cada variable del patrón queda disponible dentro de la rama donde coincidió el patrón.
**Ver también** `clases-objetos/record`, `herencia-interfaces/cast-instanceof`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.30.1.2

#### Extrae los componentes de dos records anidados
**Clave** `ejemplo`
**Objetivo** Extrae los componentes de dos records anidados.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 21.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 21
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    record Destino(String zona) {}

    record Envio(Destino destino, int cajas) {}

    public static void main(String[] args) {
        Object valor = new Envio(new Destino("N"), 4);
        if (valor instanceof Envio(Destino(String zona), int cajas)) {
            System.out.println(zona + " " + cajas);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"N 4\n","stderr":"","status":0}

### Pattern matching para switch
**Clave** `switch-patterns`
**Definición** Desde Java 21 un switch puede seleccionar casos mediante patrones de tipo, patrones de record o condiciones when. Una expresión switch debe cubrir todas las alternativas.
**Búsqueda** pattern matching switch Java, switch exhaustivo, case null, guarda when, sealed switch
**Para recordar** Escribe los casos específicos antes de otros que los abarquen. Maneja null con case null cuando forme parte del contrato.
**Ver también** `herencia-interfaces/sealed`, `herencia-interfaces/record-patterns`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11.1.1

#### Clasifica todas las alternativas de un tipo sellado
**Clave** `ejemplo`
**Objetivo** Clasifica todas las alternativas de un tipo sellado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 21.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 21
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    sealed interface Estado permits Abierto, Cerrado {}

    record Abierto(int unidades) implements Estado {}

    record Cerrado() implements Estado {}

    static String texto(Estado estado) {
        return switch (estado) {
            case null -> "sin estado";
            case Abierto(int unidades) when unidades > 0 -> "abierto " + unidades;
            case Abierto(int unidades) -> "abierto vacío";
            case Cerrado cerrado -> "cerrado";
        };
    }

    public static void main(String[] args) {
        System.out.println(texto(new Abierto(4)));
        System.out.println(texto(new Abierto(0)));
        System.out.println(texto(new Cerrado()));
        System.out.println(texto(null));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"abierto 4\nabierto vacío\ncerrado\nsin estado\n","stderr":"","status":0}

#### Obtén el diagnóstico al omitir una alternativa del tipo sellado
**Clave** `variante-ausente`
**Objetivo** Obtén el diagnóstico al omitir una alternativa del tipo sellado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 21.
**Perfil** `java-local`
**Archivo** `ErrorExhaustividad.java`
**Clase principal** `ErrorExhaustividad`
**Java mínimo** 21
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorExhaustividad {
    sealed interface Estado permits Abierto, Cerrado {}
    record Abierto() implements Estado {}
    record Cerrado() implements Estado {}

    public static void main(String[] args) {
        Estado estado = new Abierto();
        int valor = switch (estado) {
            case Abierto abierto -> 1;
        };
        System.out.println(valor);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorExhaustividad.java
```

**Resultado esperado** {"line":8,"fragment":"compiler.err.not.exhaustive"}

## Igualdad, identidad y orden
**Clave** `igualdad-orden`

### Definición
**Clave** `definicion`
**Definición** La identidad distingue objetos. La igualdad lógica compara los valores que define un tipo. Un orden permite situar esos valores antes, después o en empate.
**Búsqueda** igualdad Java, identidad Java, orden Java, igualdad lógica
**Para recordar** Decide qué valores identifican el concepto que modelas y qué criterio de orden necesita tu operación.
**Ver también** `igualdad-orden/identidad`, `igualdad-orden/comparable`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html

#### Compara instancias distintas del mismo valor y luego ordénalas
**Clave** `ejemplo`
**Objetivo** Compara instancias distintas del mismo valor y luego ordénalas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String primero = new String("A1");
        String copia = new String("A1");
        System.out.println(primero == copia);
        System.out.println(primero.equals(copia));
        System.out.println(primero.compareTo("B1") < 0);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\ntrue\n","stderr":"","status":0}

### Object y métodos heredados
**Clave** `object`
**Definición** Object es la raíz de las clases Java. Sus métodos incluyen getClass, equals, hashCode y toString.
**Búsqueda** java.lang.Object, Object Java, getClass, métodos heredados, raíz de clases
**Para recordar** Consulta getClass para saber la clase en ejecución. Usa equals según el contrato que implementa el tipo.
**Ver también** `herencia-interfaces/override`, `igualdad-orden/to-string`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html

#### Observa la clase real y la igualdad heredada
**Clave** `ejemplo`
**Objetivo** Observa la clase real y la igualdad heredada.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Caja {}

    public static void main(String[] args) {
        Object una = new Caja();
        Object otra = new Caja();
        System.out.println(una.getClass().getSimpleName());
        System.out.println(una.equals(una));
        System.out.println(una.equals(otra));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Caja\ntrue\nfalse\n","stderr":"","status":0}

### Identidad frente a igualdad lógica
**Clave** `identidad`
**Definición** Entre referencias, == comprueba si ambas apuntan al mismo objeto o son null. equals aplica la igualdad definida por el tipo del receptor.
**Búsqueda** identidad de referencia, igualdad lógica Java, Objects.equals, misma instancia
**Para recordar** Usa Objects.equals cuando necesitas comparar valores que pueden ser null.
**Ver también** `cadenas/equals`, `igualdad-orden/equals-hashcode`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Objects.html#equals(java.lang.Object,java.lang.Object)

#### Distingue un alias, una copia equivalente y un valor ausente
**Clave** `ejemplo`
**Objetivo** Distingue un alias, una copia equivalente y un valor ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        String original = new String("P4");
        String alias = original;
        String copia = new String("P4");
        System.out.println(original == alias);
        System.out.println(original == copia);
        System.out.println(Objects.equals(original, copia));
        System.out.println(Objects.equals(null, copia));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\ntrue\nfalse\n","stderr":"","status":0}

### equals y hashCode
**Clave** `equals-hashcode`
**Definición** equals establece una relación reflexiva, simétrica, transitiva y consistente para valores comparables. Si dos objetos son iguales según equals, deben tener el mismo hashCode.
**Búsqueda** equals hashCode Java, contrato de Object, hash, claves HashSet, igualdad de valor
**Para recordar** Sobrescribe los dos métodos juntos con los mismos campos relevantes. Conserva estables esos campos mientras el objeto es una clave de hash.
**Ver también** `colecciones/set-hashset`, `igualdad-orden/identidad`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode()

#### Comprueba igualdad, hash compatible y deduplicación en HashSet
**Clave** `ejemplo`
**Objetivo** Comprueba igualdad, hash compatible y deduplicación en HashSet.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Main {
    static final class Codigo {
        private final String valor;

        Codigo(String valor) {
            this.valor = Objects.requireNonNull(valor);
        }

        @Override
        public boolean equals(Object otro) {
            if (!(otro instanceof Codigo)) {
                return false;
            }
            return valor.equals(((Codigo) otro).valor);
        }

        @Override
        public int hashCode() {
            return valor.hashCode();
        }
    }

    public static void main(String[] args) {
        Codigo uno = new Codigo("B8");
        Codigo dos = new Codigo("B8");
        Set<Codigo> unicos = new HashSet<>();
        unicos.add(uno);
        unicos.add(dos);
        System.out.println(uno.equals(dos));
        System.out.println(uno.hashCode() == dos.hashCode());
        System.out.println(unicos.size());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\ntrue\n1\n","stderr":"","status":0}

### toString
**Clave** `to-string`
**Definición** toString devuelve una representación textual del objeto. Conviene que identifique sus valores útiles para leer registros o depurar.
**Búsqueda** toString Java, representación de objeto, imprimir instancia, depurar objeto
**Para recordar** Incluye campos relevantes y excluye valores sensibles. Define un formato explícito si otra aplicación debe interpretar el texto.
**Ver también** `igualdad-orden/object`, `consola/print-println`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString()

#### Muestra una representación legible de una caja
**Clave** `ejemplo`
**Objetivo** Muestra una representación legible de una caja.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class Caja {
        final String codigo;
        final int unidades;

        Caja(String codigo, int unidades) {
            this.codigo = codigo;
            this.unidades = unidades;
        }

        @Override
        public String toString() {
            return "Caja " + codigo + " (" + unidades + " unidades)";
        }
    }

    public static void main(String[] args) {
        System.out.println(new Caja("B2", 7));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Caja B2 (7 unidades)\n","stderr":"","status":0}

### Comparable y compareTo
**Clave** `comparable`
**Definición** Comparable<T> define el orden natural de un tipo. compareTo devuelve un entero negativo, cero o positivo según el orden relativo.
**Búsqueda** Comparable, compareTo Java, orden natural, comparar objetos, Comparable<T>
**Para recordar** Usa Integer.compare o una comparación explícita para evitar el desbordamiento de una resta. Hacer coincidir compareTo igual a cero con equals suele evitar sorpresas.
**Nota** Este tipo de ejemplo conserva la igualdad de identidad de Object. Si lo usas como valor en una colección ordenada, define cómo debe relacionarse su orden con equals.
**Ver también** `igualdad-orden/comparator`, `colecciones/sets-ordenados`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Comparable.html

#### Ordena códigos mediante su orden natural
**Clave** `ejemplo`
**Objetivo** Ordena códigos mediante su orden natural.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    static class Codigo implements Comparable<Codigo> {
        final int numero;

        Codigo(int numero) {
            this.numero = numero;
        }

        @Override
        public int compareTo(Codigo otro) {
            return Integer.compare(numero, otro.numero);
        }
    }

    public static void main(String[] args) {
        Codigo[] codigos = {new Codigo(12), new Codigo(4), new Codigo(8)};
        Arrays.sort(codigos);
        for (Codigo codigo : codigos) {
            System.out.println(codigo.numero);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n8\n12\n","stderr":"","status":0}

### Comparator
**Clave** `comparator`
**Definición** Comparator define un criterio de comparación externo al tipo. Puedes combinar criterios y elegir un orden ascendente o descendente.
**Búsqueda** Comparator Java, comparingInt, reversed, ordenar por criterio, orden externo
**Para recordar** Usa comparingInt para claves int. Precisa el criterio de desempate cuando el valor primario puede repetirse.
**Ver también** `igualdad-orden/comparable`, `igualdad-orden/ordenacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html

#### Ordena etiquetas por longitud y en orden descendente
**Clave** `ejemplo`
**Objetivo** Ordena etiquetas por longitud y en orden descendente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> codigos = new ArrayList<>(Arrays.asList("A1", "B234", "C56"));
        codigos.sort(Comparator.comparingInt(String::length).reversed());
        System.out.println(codigos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[B234, C56, A1]\n","stderr":"","status":0}

### Ordenación con empates
**Clave** `ordenacion`
**Definición** Un comparador puede devolver cero para dos elementos distintos. La ordenación estable de List.sort conserva el orden original de los empates.
**Búsqueda** ordenación estable Java, thenComparing, desempate, List.sort, sort estable
**Para recordar** Añade thenComparing si necesitas un resultado que no dependa del orden inicial al empatar.
**Ver también** `igualdad-orden/comparator`, `colecciones/sets-ordenados`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#sort(java.util.Comparator)

#### Compara un orden estable con un desempate alfabético
**Clave** `ejemplo`
**Objetivo** Compara un orden estable con un desempate alfabético.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> codigos = new ArrayList<>(Arrays.asList("B2", "A7", "C"));
        Comparator<String> porLongitud = Comparator.comparingInt(String::length);
        codigos.sort(porLongitud);
        System.out.println(codigos);
        codigos.sort(porLongitud.thenComparing(Comparator.naturalOrder()));
        System.out.println(codigos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[C, B2, A7]\n[C, A7, B2]\n","stderr":"","status":0}

## Genéricos
**Clave** `genericos`

### Definición
**Clave** `definicion`
**Definición** Los genéricos parametrizan tipos y métodos. El compilador usa los argumentos de tipo para comprobar inserciones, lecturas y llamadas.
**Búsqueda** genéricos Java, generics, parámetro de tipo, tipo parametrizado, List<String>
**Para recordar** Elige un argumento que exprese qué valores acepta tu código. Usa el envoltorio correspondiente si necesitas representar un primitivo.
**Ver también** `genericos/tipos-genericos`, `genericos/diamond`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Lee una cadena tipada sin conversión explícita
**Clave** `ejemplo`
**Objetivo** Lee una cadena tipada sin conversión explícita.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> etiquetas = new ArrayList<>();
        etiquetas.add("L4");
        String lectura = etiquetas.get(0);
        System.out.println(lectura);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"L4\n","stderr":"","status":0}

### Clases e interfaces genéricas
**Clave** `tipos-genericos`
**Definición** Una clase o interfaz genérica declara parámetros como T. El tipo concreto sustituye esos parámetros en la API que usa el llamador.
**Búsqueda** clase genérica, interfaz genérica, parámetro T, generic class, generic interface
**Para recordar** Limita la información de tipos a la necesaria. Un nombre corto como T resulta útil para un único valor genérico.
**Ver también** `genericos/metodos-genericos`, `herencia-interfaces/interfaces`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.2

#### Implementa una interfaz genérica y úsala para leer un entero
**Clave** `ejemplo`
**Objetivo** Implementa una interfaz genérica y úsala para leer un entero.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    interface Lectura<T> {
        T leer();
    }

    static class Valor<T> implements Lectura<T> {
        private final T dato;

        Valor(T dato) {
            this.dato = dato;
        }

        @Override
        public T leer() {
            return dato;
        }
    }

    public static void main(String[] args) {
        Lectura<Integer> sensor = new Valor<>(12);
        System.out.println(sensor.leer() + 3);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"15\n","stderr":"","status":0}

### Métodos genéricos
**Clave** `metodos-genericos`
**Definición** Un método genérico declara sus parámetros de tipo antes del retorno. El compilador puede inferirlos a partir de los argumentos y del contexto de la llamada.
**Búsqueda** método genérico Java, static <T>, generic method, inferencia de método
**Para recordar** Declara un parámetro de tipo cuando necesitas que dos posiciones de la firma estén relacionadas.
**Ver también** `genericos/tipos-genericos`, `genericos/bounds`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.4

#### Devuelve el primer valor de arrays con tipos distintos
**Clave** `ejemplo`
**Objetivo** Devuelve el primer valor de arrays con tipos distintos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static <T> T primero(T[] datos) {
        if (datos.length == 0) {
            throw new IllegalArgumentException("array vacío");
        }
        return datos[0];
    }

    public static void main(String[] args) {
        String codigo = primero(new String[]{"P9", "P3"});
        Integer unidades = primero(new Integer[]{12, 7});
        System.out.println(codigo);
        System.out.println(unidades);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"P9\n12\n","stderr":"","status":0}

### Diamond e inferencia
**Clave** `diamond`
**Definición** El operador diamond <> permite inferir los argumentos de tipo al construir objetos genéricos. El tipo esperado y los argumentos pueden aportar información.
**Búsqueda** diamond Java, diamante, new ArrayList<>, inferencia genérica, type inference
**Para recordar** Mantén <> al construir la instancia si el tipo es inferible. Omitir los signos por completo crea un tipo raw.
**Ver también** `genericos/type-erasure`, `colecciones/map-hashmap`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.9

#### Infiere los tipos de un mapa a partir de la declaración
**Clave** `ejemplo`
**Objetivo** Infiere los tipos de un mapa a partir de la declaración.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new HashMap<>();
        stock.put("A4", 9);
        int cantidad = stock.get("A4");
        System.out.println(cantidad);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

### Bounds extends
**Clave** `bounds`
**Definición** Un límite superior como T extends Number restringe los tipos admitidos y permite usar operaciones de su límite.
**Búsqueda** bounds Java, bounded type parameter, T extends Number, límites múltiples
**Para recordar** En límites múltiples, escribe primero la clase si hay una y después las interfaces.
**Ver también** `genericos/metodos-genericos`, `genericos/wildcards`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.4

#### Lee dos subtipos de Number con un método acotado
**Clave** `ejemplo`
**Objetivo** Lee dos subtipos de Number con un método acotado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static <T extends Number> double duplicar(T numero) {
        return numero.doubleValue() * 2;
    }

    public static void main(String[] args) {
        System.out.println(duplicar(6));
        System.out.println(duplicar(2.5));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12.0\n5.0\n","stderr":"","status":0}

### Wildcards ?, extends y super
**Clave** `wildcards`
**Definición** Un comodín ? representa un argumento de tipo desconocido. ? extends T expresa un subtipo de T y ? super T expresa un supertipo de T.
**Búsqueda** wildcards Java, comodines Java, ? extends, ? super, wildcard sin límite
**Para recordar** Lee un T desde ? extends T. Inserta un T en ? super T y lee como Object si desconoces el tipo exacto.
**Ver también** `genericos/invarianza-pecs`, `genericos/bounds`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.5.1

#### Transfiere un entero desde una lista productora a una consumidora
**Clave** `ejemplo`
**Objetivo** Transfiere un entero desde una lista productora a una consumidora.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Main {
    static void copiarPrimero(List<? extends Number> origen, List<? super Number> destino) {
        destino.add(origen.get(0));
    }

    public static void main(String[] args) {
        List<Integer> origen = Arrays.asList(4, 7);
        List<Object> destino = new ArrayList<>();
        copiarPrimero(origen, destino);
        List<?> lectura = destino;
        System.out.println(lectura.get(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Invarianza y PECS
**Clave** `invarianza-pecs`
**Definición** List<Integer> y List<Number> son tipos distintos sin relación de subtipo entre sí. Los comodines permiten declarar qué relación necesita una operación.
**Búsqueda** PECS, invarianza Java, producer extends consumer super, List<Integer>, List<Number>
**Para recordar** PECS resume cómo elegir comodines. Usa extends para la fuente de elementos y super para el destino.
**Ver también** `genericos/wildcards`, `colecciones/list-arraylist`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.10.2

#### Copia enteros a una lista de números con comodines acotados
**Clave** `ejemplo`
**Objetivo** Copia enteros a una lista de números con comodines acotados.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Main {
    static <T> void copiar(List<? extends T> origen, List<? super T> destino) {
        for (T valor : origen) {
            destino.add(valor);
        }
    }

    public static void main(String[] args) {
        List<Integer> lotes = Arrays.asList(2, 5);
        List<Number> numeros = new ArrayList<>();
        copiar(lotes, numeros);
        System.out.println(numeros);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[2, 5]\n","stderr":"","status":0}

#### Obtén el diagnóstico de una asignación incompatible entre listas
**Clave** `tipo-invariante`
**Objetivo** Obtén el diagnóstico de una asignación incompatible entre listas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorInvarianza.java`
**Clase principal** `ErrorInvarianza`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
import java.util.Arrays;
import java.util.List;

public class ErrorInvarianza {
    public static void main(String[] args) {
        List<Integer> enteros = Arrays.asList(2, 5);
        List<Number> numeros = enteros;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorInvarianza.java
```

**Resultado esperado** {"line":7,"fragment":"compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.util.List<java.lang.Integer>, java.util.List<java.lang.Number>)"}

### Type erasure y raw types
**Clave** `type-erasure`
**Definición** El borrado de tipos transforma tipos parametrizados para el código en ejecución. Un tipo raw nombra la clase genérica sin argumentos de tipo y ofrece menos comprobaciones estáticas.
**Búsqueda** type erasure Java, borrado de tipos, raw type, tipo crudo, unchecked
**Para recordar** Evita raw types en código nuevo. Usa un tipo concreto o List<?> según lo que sabes de los elementos.
**Ver también** `genericos/diamond`, `genericos/restricciones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.6

#### Observa la misma clase en ejecución para dos listas parametrizadas
**Clave** `ejemplo`
**Objetivo** Observa la misma clase en ejecución para dos listas parametrizadas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nombres = new ArrayList<>();
        List<Integer> cantidades = new ArrayList<>();
        System.out.println(nombres.getClass().getSimpleName());
        System.out.println(nombres.getClass() == cantidades.getClass());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"ArrayList\ntrue\n","stderr":"","status":0}

### Restricciones y arrays genéricos
**Clave** `restricciones`
**Definición** Los argumentos de tipo genéricos son referencias. Java restringe creaciones como new T() y new List<String>[n] porque el tipo necesario para esas operaciones no está disponible completamente en ejecución.
**Búsqueda** new T[], generic array creation, arrays genéricos, restricciones Java, tipos reificables
**Para recordar** Usa una colección de elementos parametrizados. Si una API requiere un array, recibe una fábrica o un array con el tipo concreto necesario.
**Ver también** `arrays/multidimensionales`, `genericos/type-erasure`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.10.1

#### Guarda listas tipadas dentro de otra lista
**Clave** `ejemplo`
**Objetivo** Guarda listas tipadas dentro de otra lista.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<List<String>> filas = new ArrayList<>();
        filas.add(Arrays.asList("A", "B"));
        filas.add(Arrays.asList("C"));
        System.out.println(filas.get(0).get(1));
        System.out.println(filas.get(1).size());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"B\n1\n","stderr":"","status":0}

#### Obtén el diagnóstico al crear un array genérico
**Clave** `array-rechazado`
**Objetivo** Obtén el diagnóstico al crear un array genérico.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorArrayGenerico.java`
**Clase principal** `ErrorArrayGenerico`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
import java.util.List;

public class ErrorArrayGenerico {
    public static void main(String[] args) {
        List<String>[] filas = new List<String>[2];
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorArrayGenerico.java
```

**Resultado esperado** {"line":5,"fragment":"compiler.err.generic.array.creation"}

## Colecciones
**Clave** `colecciones`

### Definición
**Clave** `definicion`
**Definición** Las colecciones reúnen elementos y les dan una forma de acceso. List conserva posiciones, Set representa elementos únicos y Map asocia claves con valores.
**Búsqueda** colecciones Java, Java Collections Framework, List Set Map, java.util
**Para recordar** Elige primero la interfaz según las operaciones que necesitas y después la implementación que cumpla sus requisitos.
**Ver también** `colecciones/list-arraylist`, `colecciones/set-hashset`, `colecciones/map-hashmap`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html

#### Distingue posiciones de valores únicos
**Clave** `ejemplo`
**Objetivo** Distingue posiciones de valores únicos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        List<String> pedidos = Arrays.asList("N", "C", "N");
        Set<String> destinos = new HashSet<>(pedidos);
        System.out.println(pedidos.size());
        System.out.println(destinos.size());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\n2\n","stderr":"","status":0}

### Collection e Iterable
**Clave** `collection-iterable`
**Definición** Iterable permite obtener un iterador y usar for-each. Collection amplía Iterable con operaciones como size, contains y métodos de modificación opcionales.
**Búsqueda** Collection Java, Iterable, iterator, for-each, colecciones genéricas
**Para recordar** Acepta Iterable si solo necesitas recorrer los valores. Pide Collection si necesitas su tamaño u otras operaciones.
**Ver también** `arrays/for-each`, `colecciones/iterator`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collection.html

#### Suma valores recibidos a través de Iterable
**Clave** `ejemplo`
**Objetivo** Suma valores recibidos a través de Iterable.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.Collection;

public class Main {
    static int sumar(Iterable<Integer> cantidades) {
        int total = 0;
        for (int cantidad : cantidades) {
            total += cantidad;
        }
        return total;
    }

    public static void main(String[] args) {
        Collection<Integer> cantidades = Arrays.asList(2, 4, 7);
        System.out.println(cantidades.size());
        System.out.println(sumar(cantidades));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\n13\n","stderr":"","status":0}

### List y ArrayList
**Clave** `list-arraylist`
**Definición** List conserva una secuencia de elementos y permite acceder por posición. ArrayList crece según sea necesario y admite elementos repetidos.
**Búsqueda** List Java, ArrayList, lista dinámica, índice, get, add
**Para recordar** Usa ArrayList cuando necesitas acceso frecuente por índice y agregas principalmente al final.
**Ver también** `colecciones/linked-list`, `colecciones/eleccion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html

#### Conserva el orden y los valores repetidos en una lista
**Clave** `ejemplo`
**Objetivo** Conserva el orden y los valores repetidos en una lista.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> destinos = new ArrayList<>();
        destinos.add("A");
        destinos.add("B");
        destinos.add("A");
        System.out.println(destinos);
        System.out.println(destinos.get(1));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[A, B, A]\nB\n","stderr":"","status":0}

### LinkedList
**Clave** `linked-list`
**Definición** LinkedList implementa List y Deque mediante nodos doblemente enlazados. Las operaciones de los extremos pueden hacerse directamente y el acceso por índice recorre la estructura.
**Búsqueda** LinkedList Java, lista doblemente enlazada, Deque, addFirst, removeLast
**Para recordar** Si solo necesitas una deque sin valores null, ArrayDeque suele ser una opción directa. Usa LinkedList cuando necesites también su interfaz de lista.
**Ver también** `colecciones/list-arraylist`, `colecciones/queue-deque`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html

#### Inserta y retira elementos de los extremos de una LinkedList
**Clave** `ejemplo`
**Objetivo** Inserta y retira elementos de los extremos de una LinkedList.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> ruta = new LinkedList<>();
        ruta.addLast("centro");
        ruta.addFirst("norte");
        ruta.addLast("sur");
        System.out.println(ruta.removeLast());
        System.out.println(ruta);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"sur\n[norte, centro]\n","stderr":"","status":0}

### Set y HashSet
**Clave** `set-hashset`
**Definición** Set conserva elementos únicos. HashSet usa hashCode y equals para consultar si un elemento ya pertenece al conjunto.
**Búsqueda** Set Java, HashSet, conjuntos, elementos únicos, deduplicar
**Para recordar** Para verificar un HashSet, comprueba su contenido o su tamaño sin depender del orden del recorrido.
**Ver también** `igualdad-orden/equals-hashcode`, `colecciones/sets-ordenados`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html

#### Detecta que una segunda inserción del mismo valor se rechaza
**Clave** `ejemplo`
**Objetivo** Detecta que una segunda inserción del mismo valor se rechaza.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> reservados = new HashSet<>();
        System.out.println(reservados.add("B5"));
        System.out.println(reservados.add(new String("B5")));
        System.out.println(reservados.contains("B5"));
        System.out.println(reservados.size());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\ntrue\n1\n","stderr":"","status":0}

### LinkedHashSet y TreeSet
**Clave** `sets-ordenados`
**Definición** LinkedHashSet conserva el orden de encuentro, inicialmente el de inserción. TreeSet recorre sus elementos ordenados por su orden natural o su comparador.
**Búsqueda** LinkedHashSet Java, TreeSet, conjunto ordenado, orden de inserción, SortedSet
**Para recordar** El comparador de TreeSet determina también cuándo dos elementos cuentan como duplicados.
**Ver también** `colecciones/set-hashset`, `igualdad-orden/comparable`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeSet.html

#### Compara el orden de inserción con el orden natural
**Clave** `ejemplo`
**Objetivo** Compara el orden de inserción con el orden natural.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        List<String> ruta = Arrays.asList("N", "C", "S", "N");
        System.out.println(new LinkedHashSet<>(ruta));
        System.out.println(new TreeSet<>(ruta));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[N, C, S]\n[C, N, S]\n","stderr":"","status":0}

### Map y HashMap
**Clave** `map-hashmap`
**Definición** Map asocia claves únicas con valores. HashMap organiza las claves mediante hashCode y equals y no garantiza orden de recorrido.
**Búsqueda** Map Java, HashMap, diccionario, clave valor, put, get, containsKey
**Para recordar** Una inserción con una clave existente cambia su valor. Usa containsKey para detectar la presencia si el mapa admite null como valor.
**Ver también** `colecciones/maps-ordenados`, `igualdad-orden/equals-hashcode`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html

#### Actualiza el valor de una clave sin crear otra entrada
**Clave** `ejemplo`
**Objetivo** Actualiza el valor de una clave sin crear otra entrada.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new HashMap<>();
        stock.put("P1", 2);
        Integer anterior = stock.put("P1", 9);
        System.out.println(anterior);
        System.out.println(stock.get("P1"));
        System.out.println(stock.size());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n9\n1\n","stderr":"","status":0}

### LinkedHashMap y TreeMap
**Clave** `maps-ordenados`
**Definición** LinkedHashMap conserva un orden de encuentro. TreeMap recorre claves por orden natural o por el comparador configurado.
**Búsqueda** LinkedHashMap Java, TreeMap, mapa ordenado, NavigableMap, insertar orden
**Para recordar** Usa el LinkedHashMap habitual para conservar orden de inserción. TreeMap es adecuado cuando necesitas consultas por intervalo de claves.
**Ver también** `colecciones/map-hashmap`, `colecciones/sequenced-collections`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html

#### Compara el orden de claves en LinkedHashMap y TreeMap
**Clave** `ejemplo`
**Objetivo** Compara el orden de claves en LinkedHashMap y TreeMap.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> inventario = new LinkedHashMap<>();
        inventario.put("R2", 7);
        inventario.put("R1", 3);
        inventario.put("R3", 4);
        System.out.println(inventario.keySet());
        System.out.println(new TreeMap<>(inventario).keySet());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[R2, R1, R3]\n[R1, R2, R3]\n","stderr":"","status":0}

### Map.Entry y entrySet
**Clave** `map-entry`
**Definición** entrySet devuelve una vista de los pares del mapa como objetos Map.Entry. Cada entrada permite leer su clave y su valor.
**Búsqueda** Map.Entry, entrySet Java, recorrer mapa, getKey, getValue, entradas
**Para recordar** Recorre entrySet si necesitas ambos datos. Cambiar una entrada con setValue depende de que el mapa y esa operación lo admitan.
**Ver también** `colecciones/maps-ordenados`, `colecciones/collection-iterable`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html#entrySet()

#### Lee cada par de un mapa con orden de inserción
**Clave** `ejemplo`
**Objetivo** Lee cada par de un mapa con orden de inserción.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> pedidos = new LinkedHashMap<>();
        pedidos.put("N", 3);
        pedidos.put("C", 8);
        for (Map.Entry<String, Integer> entrada : pedidos.entrySet()) {
            System.out.println(entrada.getKey() + " " + entrada.getValue());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"N 3\nC 8\n","stderr":"","status":0}

### getOrDefault, putIfAbsent y merge
**Clave** `map-operaciones`
**Definición** getOrDefault devuelve un valor alternativo si falta la clave. putIfAbsent asocia un valor cuando falta la clave o su valor es null. merge combina un valor presente con el nuevo.
**Búsqueda** getOrDefault Java, putIfAbsent, merge Map, contar frecuencia, acumular mapa
**Para recordar** Usa merge para acumular cantidades. Si la función de combinación devuelve null, se elimina la entrada.
**Ver también** `colecciones/map-hashmap`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html

#### Conserva el valor inicial y suma dos movimientos
**Clave** `ejemplo`
**Objetivo** Conserva el valor inicial y suma dos movimientos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> stock = new HashMap<>();
        System.out.println(stock.getOrDefault("A", 0));
        stock.putIfAbsent("A", 4);
        stock.putIfAbsent("A", 99);
        stock.merge("A", 5, Integer::sum);
        stock.merge("B", 2, Integer::sum);
        System.out.println(stock.get("A"));
        System.out.println(stock.get("B"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\n9\n2\n","stderr":"","status":0}

### Queue y Deque
**Clave** `queue-deque`
**Definición** Queue representa elementos pendientes de consumir. Una Deque permite agregar o retirar elementos desde los dos extremos.
**Búsqueda** Queue Java, Deque Java, ArrayDeque, cola FIFO, pila LIFO, offer, poll
**Para recordar** Usa offer y poll para trabajar con los valores de retorno al insertar y retirar. En una ArrayDeque, poll devuelve null cuando está vacía.
**Ver también** `colecciones/linked-list`, `colecciones/priority-queue`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html

#### Atiende un pedido urgente antes que dos pedidos ordinarios
**Clave** `ejemplo`
**Objetivo** Atiende un pedido urgente antes que dos pedidos ordinarios.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> pendientes = new ArrayDeque<>();
        pendientes.offerLast("P1");
        pendientes.offerLast("P2");
        pendientes.offerFirst("urgente");
        while (!pendientes.isEmpty()) {
            System.out.println(pendientes.pollFirst());
        }
        System.out.println(pendientes.pollFirst() == null);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"urgente\nP1\nP2\ntrue\n","stderr":"","status":0}

### PriorityQueue
**Clave** `priority-queue`
**Definición** PriorityQueue selecciona el siguiente elemento por orden natural o por un comparador. El orden de su iterador puede diferir del orden de extracción.
**Búsqueda** PriorityQueue Java, cola de prioridad, heap, poll, comparador de prioridad
**Para recordar** Usa poll repetidamente para observar el orden de prioridad. Añade un desempate si necesitas decidir el orden de valores de igual prioridad.
**Ver también** `colecciones/queue-deque`, `igualdad-orden/comparator`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html

#### Extrae pedidos por prioridad numérica
**Clave** `ejemplo`
**Objetivo** Extrae pedidos por prioridad numérica.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<Integer> prioridad = new PriorityQueue<>();
        prioridad.offer(5);
        prioridad.offer(2);
        prioridad.offer(8);
        while (!prioridad.isEmpty()) {
            System.out.println(prioridad.poll());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n5\n8\n","stderr":"","status":0}

### Iterator y ListIterator
**Clave** `iterator`
**Definición** Iterator recorre elementos hacia adelante. ListIterator puede avanzar, retroceder y realizar cambios admitidos a partir de su posición.
**Búsqueda** Iterator Java, ListIterator, next, previous, remove, recorrer y borrar
**Para recordar** Para modificar una lista durante el recorrido, usa las operaciones del iterador si la implementación las soporta.
**Ver también** `colecciones/collection-iterable`, `colecciones/mutabilidad`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ListIterator.html

#### Elimina un elemento con el iterador y lee los restantes hacia atrás
**Clave** `ejemplo`
**Objetivo** Elimina un elemento con el iterador y lee los restantes hacia atrás.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        List<String> cajas = new ArrayList<>(Arrays.asList("A", "vacía", "B"));
        ListIterator<String> iterador = cajas.listIterator();
        while (iterador.hasNext()) {
            if ("vacía".equals(iterador.next())) {
                iterador.remove();
            }
        }
        while (iterador.hasPrevious()) {
            System.out.println(iterador.previous());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"B\nA\n","stderr":"","status":0}

### Collections y utilidades
**Clave** `collections`
**Definición** La clase Collections reúne algoritmos y adaptadores para colecciones. Sus métodos estáticos incluyen sort, reverse, min, max y frequency.
**Búsqueda** Collections Java, Collections.reverse, Collections.frequency, utilidades de listas
**Para recordar** Comprueba qué métodos modifican el argumento. reverse necesita una lista que admita reemplazar sus elementos.
**Ver también** `colecciones/list-arraylist`, `igualdad-orden/ordenacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html

#### Invierte una lista y cuenta las repeticiones de un valor
**Clave** `ejemplo`
**Objetivo** Invierte una lista y cuenta las repeticiones de un valor.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> datos = new ArrayList<>(Arrays.asList(7, 2, 7, 4));
        Collections.reverse(datos);
        System.out.println(datos);
        System.out.println(Collections.frequency(datos, 7));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[4, 7, 2, 7]\n2\n","stderr":"","status":0}

### List.of, Set.of y Map.of
**Clave** `factorias`
**Definición** List.of, Set.of y Map.of crean colecciones no modificables desde Java 9. Rechazan null. Set.of rechaza duplicados y Map.of rechaza claves repetidas.
**Búsqueda** List.of, Set.of, Map.of, Java 9, factorías Java, UnsupportedOperationException
**Para recordar** Usa las factorías para valores fijos. Si vas a agregar elementos, construye una colección mutable con esos valores iniciales.
**Ver también** `colecciones/mutabilidad`, `colecciones/eleccion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#unmodifiable

#### Consulta las tres factorías y observa que List.of rechaza add
**Clave** `ejemplo`
**Objetivo** Consulta las tres factorías y observa que List.of rechaza add.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.List;
import java.util.Map;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = List.of(1, 2);
        System.out.println(numeros);
        try {
            numeros.add(3);
        } catch (UnsupportedOperationException error) {
            System.out.println(error.getClass().getSimpleName());
        }
        System.out.println(Set.of("N", "S").contains("N"));
        System.out.println(Map.of("N", 2).get("N"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[1, 2]\nUnsupportedOperationException\ntrue\n2\n","stderr":"","status":0}

### Colecciones no modificables y vistas
**Clave** `mutabilidad`
**Definición** Una vista no modificable bloquea cambios por esa referencia y refleja los cambios del origen. List.copyOf crea una lista no modificable cuyo contenido estructural queda fijado.
**Búsqueda** Collections.unmodifiableList, List.copyOf, vista no modificable, lista inmutable, copia superficial
**Para recordar** Elige una vista para observar el origen o una copia para conservar el estado actual. Los elementos mutables pueden seguir compartiéndose.
**Ver también** `colecciones/factorias`, `clases-objetos/inmutabilidad`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#copyOf(java.util.Collection)

#### Cambia el origen y compara la vista con la copia
**Clave** `ejemplo`
**Objetivo** Cambia el origen y compara la vista con la copia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 10.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 10
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> origen = new ArrayList<>(List.of("A"));
        List<String> vista = Collections.unmodifiableList(origen);
        List<String> copia = List.copyOf(origen);
        origen.add("B");
        System.out.println(vista);
        System.out.println(copia);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[A, B]\n[A]\n","stderr":"","status":0}

### SequencedCollection, SequencedSet y SequencedMap
**Clave** `sequenced-collections`
**Definición** Desde Java 21, SequencedCollection y sus variantes para conjuntos y mapas exponen el orden de encuentro con operaciones de extremos y una vista invertida.
**Búsqueda** SequencedCollection, SequencedSet, SequencedMap, getFirst, getLast, reversed, Java 21
**Para recordar** reversed devuelve una vista del orden opuesto. La implementación determina qué operaciones de cambio admite.
**Ver también** `colecciones/sets-ordenados`, `colecciones/maps-ordenados`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html

#### Consulta extremos y orden invertido en colección, conjunto y mapa
**Clave** `ejemplo`
**Objetivo** Consulta extremos y orden invertido en colección, conjunto y mapa.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 21.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 21
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.SequencedCollection;
import java.util.SequencedMap;
import java.util.SequencedSet;

public class Main {
    public static void main(String[] args) {
        SequencedCollection<String> lista = new ArrayList<>(List.of("N", "C", "S"));
        SequencedSet<String> conjunto = new LinkedHashSet<>(lista);
        SequencedMap<String, Integer> mapa = new LinkedHashMap<>();
        mapa.put("N", 3);
        mapa.put("S", 4);
        System.out.println(lista.getFirst() + " " + lista.getLast());
        System.out.println(conjunto.reversed());
        System.out.println(mapa.reversed().firstEntry().getKey());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"N S\n[S, C, N]\nS\n","stderr":"","status":0}

### Complejidad y elección de estructura
**Clave** `eleccion`
**Definición** La estructura adecuada depende de las operaciones dominantes. ArrayList permite acceso por índice rápido, HashMap ofrece búsquedas por clave habitualmente constantes y TreeMap garantiza costo logarítmico en sus operaciones básicas.
**Búsqueda** elegir colección Java, complejidad ArrayList, HashMap O(1), TreeMap O(log n), estructuras
**Para recordar** Elige una estructura por el contrato de acceso y orden. Considera el costo de desplazar elementos, las comparaciones y la calidad de la distribución del hash.
**Nota** El ejemplo muestra operaciones de cada interfaz. En HashMap, el costo habitual supone que los hashes distribuyen bien las claves.
**Ver también** `colecciones/list-arraylist`, `colecciones/map-hashmap`, `colecciones/maps-ordenados`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html

#### Usa una lista para posiciones, un mapa para claves y un árbol para rangos
**Clave** `ejemplo`
**Objetivo** Usa una lista para posiciones, un mapa para claves y un árbol para rangos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NavigableMap;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        List<String> ruta = new ArrayList<>(Arrays.asList("N", "C", "S"));
        Map<String, Integer> porZona = new HashMap<>();
        porZona.put("N", 7);
        porZona.put("S", 3);
        NavigableMap<String, Integer> ordenado = new TreeMap<>(porZona);
        System.out.println(ruta.get(1));
        System.out.println(porZona.get("S"));
        System.out.println(ordenado.headMap("S", false).keySet());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"C\n3\n[N]\n","stderr":"","status":0}

## Excepciones y recursos
**Clave** `excepciones`

### Definición
**Clave** `definicion`
**Definición** Una excepción interrumpe el flujo actual y se propaga hasta un manejador compatible. Puede comunicar que una operación no pudo completarse.
**Búsqueda** excepciones Java, lanzar excepción, manejar error, flujo excepcional
**Para recordar** Captura una excepción en un nivel que pueda recuperarse, dar contexto o comunicar el error.
**Ver también** `excepciones/try-catch`, `consola/parseo`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html

#### Recupera una conversión inválida con un valor alternativo
**Clave** `ejemplo`
**Objetivo** Recupera una conversión inválida con un valor alternativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int cantidad;
        try {
            cantidad = Integer.parseInt("docena");
        } catch (NumberFormatException error) {
            cantidad = 0;
        }
        System.out.println(cantidad);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\n","stderr":"","status":0}

### Throwable, Error y Exception
**Clave** `jerarquia`
**Definición** Throwable es el tipo base de los valores lanzables. Exception representa errores que una aplicación puede gestionar. Error suele indicar problemas graves del entorno o de la aplicación.
**Búsqueda** Throwable Java, Error Java, Exception, RuntimeException, jerarquía excepciones
**Para recordar** Captura excepciones específicas que puedas manejar. Los subtipos de Error y RuntimeException son unchecked.
**Ver también** `excepciones/checked-unchecked`, `excepciones/stack-trace`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html

#### Comprueba las ramas de la jerarquía sin provocar un fallo grave
**Clave** `ejemplo`
**Objetivo** Comprueba las ramas de la jerarquía sin provocar un fallo grave.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        Throwable entrada = new IllegalArgumentException("cantidad");
        Throwable sistema = new AssertionError("invariante");
        System.out.println(entrada instanceof RuntimeException);
        System.out.println(entrada instanceof Exception);
        System.out.println(sistema instanceof Error);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\ntrue\ntrue\n","stderr":"","status":0}

### Checked y unchecked exceptions
**Clave** `checked-unchecked`
**Definición** Una excepción checked debe capturarse o declararse cuando el compilador puede detectar que una operación la lanza. Las unchecked se propagan sin exigir esa declaración.
**Búsqueda** checked exception Java, unchecked exceptions, IOException, excepción comprobada
**Para recordar** Incluye en throws la excepción checked que el llamador deba gestionar. Captura una excepción concreta cuando puedas dar una respuesta.
**Ver también** `excepciones/throw-throws`, `excepciones/jerarquia`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html#jls-11.2

#### Captura una IOException declarada por el método
**Clave** `ejemplo`
**Objetivo** Captura una IOException declarada por el método.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.IOException;

public class Main {
    static void cargar() throws IOException {
        throw new IOException("fuente cerrada");
    }

    public static void main(String[] args) {
        try {
            cargar();
        } catch (IOException error) {
            System.out.println(error.getMessage());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"fuente cerrada\n","stderr":"","status":0}

#### Obtén el diagnóstico al olvidar una excepción checked
**Clave** `falta-manejar-checked`
**Objetivo** Obtén el diagnóstico al olvidar una excepción checked.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorChecked.java`
**Clase principal** `ErrorChecked`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
import java.io.IOException;

public class ErrorChecked {
    static void cargar() throws IOException {
        throw new IOException("fuente cerrada");
    }

    public static void main(String[] args) {
        cargar();
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorChecked.java
```

**Resultado esperado** {"line":9,"fragment":"compiler.err.unreported.exception.need.to.catch.or.throw: java.io.IOException"}

### try y catch
**Clave** `try-catch`
**Definición** try delimita el código que puede fallar. El primer catch compatible recibe la excepción si esta se lanza dentro del try.
**Búsqueda** try catch Java, capturar excepción, catch específico, manejar NumberFormatException
**Para recordar** Coloca los catch específicos antes de los generales. Limita el try a la operación cuyo fallo quieres reconocer.
**Ver también** `consola/parseo`, `excepciones/multi-catch`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.1

#### Clasifica entradas que producen una lectura o una excepción
**Clave** `ejemplo`
**Objetivo** Clasifica entradas que producen una lectura o una excepción.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (String dato : new String[]{"17", "tres"}) {
            try {
                System.out.println(Integer.parseInt(dato));
            } catch (NumberFormatException error) {
                System.out.println("cantidad inválida");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"17\ncantidad inválida\n","stderr":"","status":0}

### finally
**Clave** `finally`
**Definición** finally ejecuta su bloque cuando salen normalmente el try y sus catch, y también cuando terminan abruptamente mediante retorno o excepción.
**Búsqueda** finally Java, limpieza, try finally, orden finally, return
**Para recordar** Evita return y excepciones accidentales dentro de finally. Una terminación abrupta de finally puede reemplazar el resultado o el error anterior.
**Ver también** `excepciones/try-with-resources`, `metodos/return`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.2

#### Observa que finally ejecuta una acción antes de devolver el valor
**Clave** `ejemplo`
**Objetivo** Observa que finally ejecuta una acción antes de devolver el valor.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int total() {
        try {
            return 7;
        } finally {
            System.out.println("termina");
        }
    }

    public static void main(String[] args) {
        System.out.println(total());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"termina\n7\n","stderr":"","status":0}

### throw y throws
**Clave** `throw-throws`
**Definición** throw lanza un objeto Throwable. throws forma parte de la declaración de un método e indica excepciones que pueden propagarse a quien lo invoca.
**Búsqueda** throw Java, throws Java, lanzar excepción, declarar IOException
**Para recordar** Lanza una excepción que explique el fallo y declara las checked que correspondan al contrato del método.
**Ver también** `excepciones/checked-unchecked`, `excepciones/personalizadas`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.6

#### Declara IOException y propaga el fallo hasta main
**Clave** `ejemplo`
**Objetivo** Declara IOException y propaga el fallo hasta main.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.IOException;

public class Main {
    static int obtener(int origen) throws IOException {
        if (origen < 0) {
            throw new IOException("fuente inválida");
        }
        return origen;
    }

    public static void main(String[] args) {
        try {
            obtener(-1);
        } catch (IOException error) {
            System.out.println(error.getMessage());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"fuente inválida\n","stderr":"","status":0}

### Multi-catch
**Clave** `multi-catch`
**Definición** Un multi-catch une varias alternativas con | cuando comparten tratamiento. Las alternativas deben ser tipos que no sean subtipos entre sí.
**Búsqueda** multi-catch Java, catch con pipe, captura múltiple, dos excepciones
**Para recordar** Comparte el manejador cuando la acción sea la misma. Si la recuperación depende de la causa, declara catch diferentes.
**Ver también** `excepciones/try-catch`, `excepciones/checked-unchecked`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20

#### Gestiona dos fallos de entrada con el mismo manejador
**Clave** `ejemplo`
**Objetivo** Gestiona dos fallos de entrada con el mismo manejador.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.IOException;

public class Main {
    static void procesar(String dato) throws IOException {
        if ("cerrado".equals(dato)) {
            throw new IOException("origen cerrado");
        }
        Integer.parseInt(dato);
    }

    public static void main(String[] args) {
        for (String dato : new String[]{"?", "cerrado"}) {
            try {
                procesar(dato);
            } catch (IOException | NumberFormatException error) {
                System.out.println(error.getClass().getSimpleName());
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"NumberFormatException\nIOException\n","stderr":"","status":0}

### Try-with-resources y AutoCloseable
**Clave** `try-with-resources`
**Definición** try-with-resources cierra las instancias AutoCloseable adquiridas. Si el cuerpo falla y close también falla, se conserva la excepción del cuerpo y la de cierre queda suprimida.
**Búsqueda** try-with-resources, AutoCloseable, getSuppressed, excepción suprimida, cerrar recursos
**Para recordar** Consulta getSuppressed para recuperar los fallos de cierre. Con varios recursos, Java los cierra en orden inverso al de adquisición.
**Ver también** `excepciones/finally`, `excepciones/stack-trace`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.3

#### Comprueba el cierre de un recurso y conserva los dos errores
**Clave** `ejemplo`
**Objetivo** Comprueba el cierre de un recurso y conserva los dos errores.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.IOException;

public class Main {
    static class Lector implements AutoCloseable {
        Lector() {
            System.out.println("abrir");
        }

        void leer() throws IOException {
            System.out.println("procesar");
            throw new IOException("lectura");
        }

        @Override
        public void close() throws IOException {
            System.out.println("cerrar");
            throw new IOException("cierre");
        }
    }

    public static void main(String[] args) {
        try (Lector lector = new Lector()) {
            lector.leer();
        } catch (IOException error) {
            System.out.println("principal: " + error.getMessage());
            for (Throwable suprimida : error.getSuppressed()) {
                System.out.println("suprimida: " + suprimida.getMessage());
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"abrir\nprocesar\ncerrar\nprincipal: lectura\nsuprimida: cierre\n","stderr":"","status":0}

### Excepciones propias
**Clave** `personalizadas`
**Definición** Una excepción propia comunica un fallo del dominio con un tipo específico. Puede conservar datos estructurados y una causa.
**Búsqueda** excepción propia Java, custom exception, excepción de dominio, extends Exception
**Para recordar** Crea un tipo propio cuando el llamador necesite distinguir ese fallo para tomar una decisión.
**Ver también** `excepciones/throw-throws`, `clases-objetos/encapsulacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Exception.html

#### Comunica la cantidad disponible en una reserva rechazada
**Clave** `ejemplo`
**Objetivo** Comunica la cantidad disponible en una reserva rechazada.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static class StockInsuficiente extends Exception {
        final int disponible;

        StockInsuficiente(int disponible) {
            super("stock insuficiente");
            this.disponible = disponible;
        }
    }

    static void reservar(int cantidad) throws StockInsuficiente {
        int disponible = 3;
        if (cantidad > disponible) {
            throw new StockInsuficiente(disponible);
        }
    }

    public static void main(String[] args) {
        try {
            reservar(7);
        } catch (StockInsuficiente error) {
            System.out.println(error.getMessage());
            System.out.println(error.disponible);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"stock insuficiente\n3\n","stderr":"","status":0}

### Stack trace y causas
**Clave** `stack-trace`
**Definición** La traza registra llamadas asociadas al momento de captura de la excepción. Una excepción envolvente puede conservar la original como causa.
**Búsqueda** stack trace Java, getCause, printStackTrace, causa, traza de pila
**Para recordar** Conserva la causa al agregar contexto. Usa getCause y lee los marcos que corresponden al código que puedes corregir.
**Ver también** `excepciones/try-with-resources`, `excepciones/personalizadas`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html#getCause()

#### Agrega contexto y muestra la causa con su método de origen
**Clave** `ejemplo`
**Objetivo** Agrega contexto y muestra la causa con su método de origen.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static void ejecutar() {
        try {
            cantidad("?");
        } catch (NumberFormatException error) {
            throw new IllegalStateException("pedido inválido", error);
        }
    }

    static int cantidad(String texto) {
        return Integer.parseInt(texto);
    }

    public static void main(String[] args) {
        try {
            ejecutar();
        } catch (IllegalStateException error) {
            Throwable causa = error.getCause();
            System.out.println(error.getMessage());
            System.out.println(causa.getClass().getSimpleName());
            for (StackTraceElement marco : causa.getStackTrace()) {
                if (marco.getClassName().equals(Main.class.getName())) {
                    System.out.println(marco.getMethodName());
                    break;
                }
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"pedido inválido\nNumberFormatException\ncantidad\n","stderr":"","status":0}

### Validación frente a manejo de excepciones
**Clave** `validacion`
**Definición** La validación verifica condiciones conocidas, como un rango permitido. El manejo de excepciones actúa cuando una operación comunica un fallo mediante una excepción.
**Búsqueda** validación Java, validar datos, manejo de excepciones, precondiciones
**Para recordar** Expresa los casos esperados como decisiones del flujo. Usa la excepción concreta de una operación para distinguir un fallo que esa API comunica por excepción.
**Ver también** `clases-objetos/encapsulacion`, `consola/parseo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html#parseInt(java.lang.String)

#### Separa una entrada inválida para el negocio de un formato inválido
**Clave** `ejemplo`
**Objetivo** Separa una entrada inválida para el negocio de un formato inválido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (String texto : new String[]{"4", "-1", "NA"}) {
            try {
                int cantidad = Integer.parseInt(texto);
                if (cantidad <= 0) {
                    System.out.println("fuera de rango");
                } else {
                    System.out.println("aceptada " + cantidad);
                }
            } catch (NumberFormatException error) {
                System.out.println("formato inválido");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"aceptada 4\nfuera de rango\nformato inválido\n","stderr":"","status":0}

## Lambdas e interfaces funcionales
**Clave** `lambdas`

### Definición
**Clave** `definicion`
**Definición** Una lambda expresa el comportamiento que espera una interfaz funcional. El compilador obtiene los tipos a partir de la firma de destino.
**Búsqueda** lambda Java, interfaz funcional, expresión funcional, función como valor
**Para recordar** Lee la firma de la interfaz para saber qué recibe y qué devuelve tu lambda.
**Ver también** `lambdas/lambda`, `lambdas/predicate`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27

#### Guarda un criterio y úsalo para comprobar dos cantidades
**Clave** `ejemplo`
**Objetivo** Guarda un criterio y úsalo para comprobar dos cantidades.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> disponible = stock -> stock > 0;
        System.out.println(disponible.test(4));
        System.out.println(disponible.test(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\n","stderr":"","status":0}

### @FunctionalInterface y SAM
**Clave** `functional-interface`
**Definición** Una interfaz funcional tiene un único método abstracto relevante para su contrato. Puede declarar métodos default y static.
**Búsqueda** FunctionalInterface, SAM Java, single abstract method, interfaz funcional propia
**Para recordar** Usa @FunctionalInterface para que el compilador verifique que el contrato admite una lambda.
**Ver también** `lambdas/lambda`, `herencia-interfaces/interfaces`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.8

#### Implementa una interfaz de precio mediante una lambda
**Clave** `ejemplo`
**Objetivo** Implementa una interfaz de precio mediante una lambda.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    @FunctionalInterface
    interface Tarifa {
        int calcular(int cajas);
    }

    public static void main(String[] args) {
        Tarifa porCaja = cajas -> cajas * 6;
        System.out.println(porCaja.calcular(4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

### Expresiones lambda
**Clave** `lambda`
**Definición** Una lambda separa parámetros y cuerpo con ->. Un cuerpo puede ser una expresión o un bloque de sentencias.
**Búsqueda** expresión lambda Java, parámetros lambda, cuerpo lambda, ->
**Para recordar** Si la firma devuelve un valor y escribes un bloque, entrega el resultado con return en todos los caminos que terminan normalmente.
**Ver también** `lambdas/functional-interface`, `lambdas/operators`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27

#### Calcula el mismo importe con una expresión y con un bloque
**Clave** `ejemplo`
**Objetivo** Calcula el mismo importe con una expresión y con un bloque.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.IntUnaryOperator;

public class Main {
    public static void main(String[] args) {
        IntUnaryOperator expresion = cajas -> cajas * 5;
        IntUnaryOperator bloque = cajas -> {
            int subtotal = cajas * 5;
            return subtotal;
        };
        System.out.println(expresion.applyAsInt(3));
        System.out.println(bloque.applyAsInt(3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"15\n15\n","stderr":"","status":0}

### Captura y effectively final
**Clave** `captura`
**Definición** Una lambda puede usar variables locales final o efectivamente finales. El compilador comprueba que una variable local capturada no se reasigne.
**Búsqueda** captura lambda, effectively final, variable efectivamente final, closure Java
**Para recordar** Capturar una referencia no vuelve inmutable su objeto. Prefiere capturar datos estables si la función debe ser predecible.
**Ver también** `tipos-variables/final`, `lambdas/lambda`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27.2

#### Captura un factor y reutilízalo con dos argumentos
**Clave** `ejemplo`
**Objetivo** Captura un factor y reutilízalo con dos argumentos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.IntUnaryOperator;

public class Main {
    public static void main(String[] args) {
        int unidadesPorCaja = 6;
        IntUnaryOperator unidades = cajas -> cajas * unidadesPorCaja;
        System.out.println(unidades.applyAsInt(2));
        System.out.println(unidades.applyAsInt(5));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n30\n","stderr":"","status":0}

### Method references ::
**Clave** `method-reference`
**Definición** Una referencia con :: usa un método o constructor existente como implementación de una interfaz funcional compatible.
**Búsqueda** method reference Java, referencia a método, ::, referencia a constructor
**Para recordar** Distingue Tipo::metodo, que puede recibir la instancia como argumento, de objeto::metodo, que ya tiene un receptor.
**Ver también** `lambdas/function`, `lambdas/predicate`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.13

#### Mide una cadena y aplica una búsqueda sobre un receptor fijo
**Clave** `ejemplo`
**Objetivo** Mide una cadena y aplica una búsqueda sobre un receptor fijo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.Predicate;
import java.util.function.ToIntFunction;

public class Main {
    public static void main(String[] args) {
        ToIntFunction<String> longitud = String::length;
        Predicate<String> aparece = "L7-L8"::contains;
        System.out.println(longitud.applyAsInt("L7"));
        System.out.println(aparece.test("L8"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\ntrue\n","stderr":"","status":0}

### Predicate
**Clave** `predicate`
**Definición** Predicate<T> recibe un valor y devuelve boolean en test. and, or y negate permiten combinar criterios.
**Búsqueda** Predicate Java, test, and, or, negate, predicado
**Para recordar** Usa and y or para conservar el cortocircuito al combinar predicados.
**Ver también** `operadores/logicos`, `streams/filter`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Predicate.html

#### Comprueba que una cantidad esté dentro de un intervalo
**Clave** `ejemplo`
**Objetivo** Comprueba que una cantidad esté dentro de un intervalo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> positiva = valor -> valor > 0;
        Predicate<Integer> admitida = positiva.and(valor -> valor <= 12);
        System.out.println(admitida.test(7));
        System.out.println(admitida.test(13));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\n","stderr":"","status":0}

### Function y BiFunction
**Clave** `function`
**Definición** Function<T,R> transforma un argumento en un resultado. BiFunction<T,U,R> transforma dos argumentos en un resultado.
**Búsqueda** Function Java, BiFunction Java, apply, función dos argumentos, transformar
**Para recordar** Usa apply para invocar ambas interfaces. Elige el tipo de retorno que representa la conversión.
**Ver también** `lambdas/composicion`, `lambdas/operators`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/BiFunction.html

#### Extrae una longitud y también combina dos textos
**Clave** `ejemplo`
**Objetivo** Extrae una longitud y también combina dos textos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.BiFunction;
import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<String, Integer> longitud = String::length;
        BiFunction<String, Integer, String> folio = (prefijo, numero) -> prefijo + "-" + numero;
        System.out.println(longitud.apply("R12"));
        System.out.println(folio.apply("R", 12));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\nR-12\n","stderr":"","status":0}

### Consumer y BiConsumer
**Clave** `consumer`
**Definición** Consumer<T> recibe un argumento y su operación accept no devuelve un valor. BiConsumer hace lo mismo con dos argumentos.
**Búsqueda** Consumer Java, BiConsumer Java, accept, acción, efecto lateral
**Para recordar** Usa estas interfaces cuando la operación sea una acción como imprimir o anotar un dato.
**Ver también** `lambdas/function`, `streams/for-each`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/BiConsumer.html

#### Imprime un aviso simple y después un par de datos
**Clave** `ejemplo`
**Objetivo** Imprime un aviso simple y después un par de datos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.BiConsumer;
import java.util.function.Consumer;

public class Main {
    public static void main(String[] args) {
        Consumer<String> aviso = System.out::println;
        BiConsumer<String, Integer> etiqueta = (codigo, stock) -> aviso.accept(codigo + " " + stock);
        aviso.accept("Inventario");
        etiqueta.accept("P2", 3);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Inventario\nP2 3\n","stderr":"","status":0}

### Supplier
**Clave** `supplier`
**Definición** Supplier<T> produce un resultado sin argumentos mediante get. Puede construir un objeto cuando se solicita.
**Búsqueda** Supplier Java, get, proveedor, construcción diferida, fábrica
**Para recordar** Si cada llamada necesita un objeto nuevo, coloca la construcción dentro del Supplier.
**Ver también** `lambdas/method-reference`, `lambdas/optional`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Supplier.html

#### Crea listas independientes con una referencia a constructor
**Clave** `ejemplo`
**Objetivo** Crea listas independientes con una referencia a constructor.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.Supplier;

public class Main {
    public static void main(String[] args) {
        Supplier<List<String>> nueva = ArrayList::new;
        List<String> primera = nueva.get();
        List<String> segunda = nueva.get();
        primera.add("P1");
        System.out.println(primera.size() + " " + segunda.size());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1 0\n","stderr":"","status":0}

### UnaryOperator y BinaryOperator
**Clave** `operators`
**Definición** UnaryOperator<T> transforma un T en otro T. BinaryOperator<T> combina dos T y produce un T.
**Búsqueda** UnaryOperator, BinaryOperator, operadores funcionales Java, Integer::sum
**Para recordar** Elige estas interfaces cuando argumentos y resultado tengan el mismo tipo.
**Ver también** `lambdas/function`, `streams/reduce`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/BinaryOperator.html

#### Ajusta una cantidad y combina dos movimientos
**Clave** `ejemplo`
**Objetivo** Ajusta una cantidad y combina dos movimientos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.BinaryOperator;
import java.util.function.UnaryOperator;

public class Main {
    public static void main(String[] args) {
        UnaryOperator<Integer> doble = valor -> valor * 2;
        BinaryOperator<Integer> sumar = Integer::sum;
        System.out.println(doble.apply(7));
        System.out.println(sumar.apply(7, -2));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14\n5\n","stderr":"","status":0}

### Composición de funciones
**Clave** `composicion`
**Definición** Function.andThen ejecuta primero la función receptora. Function.compose ejecuta primero la función que recibe como argumento.
**Búsqueda** Function.compose, Function.andThen, composición de funciones Java
**Para recordar** Lee de izquierda a derecha con andThen. Comprueba que los tipos entre pasos sean compatibles.
**Ver también** `lambdas/function`, `streams/pipeline`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Function.html

#### Cambia el orden de dos transformaciones numéricas
**Clave** `ejemplo`
**Objetivo** Cambia el orden de dos transformaciones numéricas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<Integer, Integer> sumarDos = valor -> valor + 2;
        Function<Integer, Integer> triplicar = valor -> valor * 3;
        System.out.println(sumarDos.andThen(triplicar).apply(4));
        System.out.println(sumarDos.compose(triplicar).apply(4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"18\n14\n","stderr":"","status":0}

### Optional
**Clave** `optional`
**Definición** Optional representa un valor presente o la ausencia de valor. map transforma un valor presente, y orElseGet obtiene una alternativa solo si hace falta.
**Búsqueda** Optional Java, ofNullable, empty, map, orElseGet, ausencia
**Para recordar** Devuelve un Optional vacío para una búsqueda sin resultado. Usa una alternativa explícita cuando la ausencia tenga un significado válido.
**Ver también** `lambdas/supplier`, `streams/find`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html

#### Busca una etiqueta y aplica una alternativa diferida
**Clave** `ejemplo`
**Objetivo** Busca una etiqueta y aplica una alternativa diferida.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        Optional<String> codigo = Optional.ofNullable(null);
        System.out.println(codigo.map(String::trim).orElseGet(() -> "sin código"));
        System.out.println(Optional.of(" L7 ").map(String::trim).orElse("sin código"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"sin código\nL7\n","stderr":"","status":0}

## Streams
**Clave** `streams`

### Definición
**Clave** `definicion`
**Definición** Un stream describe un recorrido y un cálculo sobre elementos de una fuente. Encadena operaciones intermedias y consume el pipeline con una operación terminal.
**Búsqueda** streams Java, Stream API, pipeline, operación terminal, procesamiento de secuencias
**Para recordar** Crea un stream nuevo para cada recorrido. La colección de origen puede seguir utilizándose.
**Ver también** `streams/pipeline`, `streams/lazy-evaluation`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Cuenta elementos de una colección sin modificarla
**Clave** `ejemplo`
**Objetivo** Cuenta elementos de una colección sin modificarla.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> codigos = Arrays.asList("P1", "P2", "P3");
        System.out.println(codigos.stream().count());
        System.out.println(codigos.get(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\nP1\n","stderr":"","status":0}

### Creación y pipeline
**Clave** `pipeline`
**Definición** Un pipeline encadena una fuente, operaciones intermedias como filter, sorted y map, y una operación terminal que produce el resultado.
**Búsqueda** pipeline Java, Stream.of, Collection.stream, filtrar ordenar map, inventario Java
**Para recordar** Ordena con un desempate cuando dos productos tienen el mismo precio. El inventario usa centavos enteros y una copia literal de la semilla.
**Ver también** `streams/filter`, `streams/imperativo`, `archivos/csv`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Ordena los productos con stock por precio y código
**Clave** `ejemplo`
**Objetivo** Ordena los productos con stock por precio y código.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 16.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 16
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Comparator;
import java.util.List;

public class Main {
    record Producto(String id, String categoria, int precioCentavos, int stock) {}

    static List<Producto> productos() {
        return List.of(
            new Producto("P1", "papeleria", 1250, 4),
            new Producto("P2", "papeleria", 500, 0),
            new Producto("P3", "tecnologia", 3000, 2),
            new Producto("P4", "tecnologia", 3000, 1),
            new Producto("P5", "hogar", 0, 3)
        );
    }

    public static void main(String[] args) {
        List<String> codigos = productos().stream()
            .filter(producto -> producto.stock() > 0)
            .sorted(Comparator.comparingInt(Producto::precioCentavos).reversed()
                .thenComparing(Producto::id))
            .map(Producto::id)
            .toList();
        System.out.println(codigos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[P3, P4, P1, P5]\n","stderr":"","status":0}

### filter
**Clave** `filter`
**Definición** filter conserva los elementos para los que el predicado devuelve true. Los elementos conservan su valor.
**Búsqueda** Stream.filter, filtrar stream, predicado Java, elementos que cumplen
**Para recordar** Usa filter para elegir filas y map para transformar los valores que quedan.
**Ver también** `lambdas/predicate`, `streams/map-flatmap`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Conserva solo las cantidades vendibles
**Clave** `ejemplo`
**Objetivo** Conserva solo las cantidades vendibles.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<Integer> disponibles = Stream.of(4, 0, 2, -1, 3)
            .filter(stock -> stock > 0)
            .collect(Collectors.toList());
        System.out.println(disponibles);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[4, 2, 3]\n","stderr":"","status":0}

### map y flatMap
**Clave** `map-flatmap`
**Definición** map produce un resultado por elemento de entrada. flatMap transforma cada elemento en un stream y concatena los streams resultantes.
**Búsqueda** Stream.map, Stream.flatMap, aplanar streams, transformar elementos
**Para recordar** Si una fila puede aportar varios resultados, usa flatMap para obtener una secuencia plana.
**Ver también** `lambdas/function`, `arrays/multidimensionales`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Distingue las filas transformadas de sus elementos aplanados
**Clave** `ejemplo`
**Objetivo** Distingue las filas transformadas de sus elementos aplanados.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<List<String>> filas = Arrays.asList(
            Arrays.asList("P1", "P2"), Arrays.asList("P3"));
        System.out.println(filas.stream().map(List::size).collect(Collectors.toList()));
        System.out.println(filas.stream().flatMap(List::stream).collect(Collectors.toList()));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[2, 1]\n[P1, P2, P3]\n","stderr":"","status":0}

### distinct
**Clave** `distinct`
**Definición** distinct elimina duplicados según equals. En un stream ordenado conserva la primera aparición de cada valor.
**Búsqueda** Stream.distinct, deduplicar Java, valores únicos, stream quitar duplicados
**Para recordar** Define equals y hashCode de manera coherente si necesitas eliminar duplicados de objetos propios.
**Ver también** `igualdad-orden/equals-hashcode`, `colecciones/set-hashset`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Deduplica códigos conservando el orden de encuentro
**Clave** `ejemplo`
**Objetivo** Deduplica códigos conservando el orden de encuentro.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<String> unicos = Stream.of("P3", "P1", "P3", "P2", "P1")
            .distinct().collect(Collectors.toList());
        System.out.println(unicos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[P3, P1, P2]\n","stderr":"","status":0}

### sorted
**Clave** `sorted`
**Definición** sorted entrega un stream ordenado por el orden natural o por un Comparator. La fuente se mantiene como estaba.
**Búsqueda** Stream.sorted, ordenar stream Java, Comparator, orden descendente
**Para recordar** Define el desempate en el comparador si dos elementos pueden compartir la clave principal.
**Ver también** `igualdad-orden/ordenacion`, `streams/limit-skip`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Ordena códigos por longitud y alfabéticamente cuando empatan
**Clave** `ejemplo`
**Objetivo** Ordena códigos por longitud y alfabéticamente cuando empatan.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> codigos = Arrays.asList("B2", "A1", "C", "F17");
        Comparator<String> criterio = Comparator.comparingInt(String::length)
            .thenComparing(Comparator.naturalOrder());
        System.out.println(codigos.stream().sorted(criterio).collect(Collectors.toList()));
        System.out.println(codigos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[C, A1, B2, F17]\n[B2, A1, C, F17]\n","stderr":"","status":0}

### limit y skip
**Clave** `limit-skip`
**Definición** skip descarta los primeros elementos y limit toma hasta una cantidad indicada. El orden en que se encadenan cambia el resultado.
**Búsqueda** Stream.limit, Stream.skip, paginar stream Java, primeros elementos
**Para recordar** Conserva un orden de encuentro definido si quieres seleccionar una página estable de resultados.
**Ver también** `streams/sorted`, `streams/find`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Obtén la segunda página de dos códigos
**Clave** `ejemplo`
**Objetivo** Obtén la segunda página de dos códigos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<String> pagina = Stream.of("P1", "P2", "P3", "P4", "P5")
            .skip(2).limit(2).collect(Collectors.toList());
        System.out.println(pagina);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[P3, P4]\n","stderr":"","status":0}

### anyMatch, allMatch y noneMatch
**Clave** `match`
**Definición** anyMatch comprueba si algún elemento coincide, allMatch si coinciden todos y noneMatch si no coincide ninguno. Pueden terminar al conocer la respuesta.
**Búsqueda** anyMatch, allMatch, noneMatch, cortocircuito streams, stream vacío
**Para recordar** En un stream vacío, anyMatch devuelve false. allMatch y noneMatch devuelven true.
**Ver también** `streams/find`, `lambdas/predicate`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Comprueba disponibilidad y el resultado de allMatch en vacío
**Clave** `ejemplo`
**Objetivo** Comprueba disponibilidad y el resultado de allMatch en vacío.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<Integer> stock = Arrays.asList(4, 0, 3);
        System.out.println(stock.stream().anyMatch(cantidad -> cantidad > 0));
        System.out.println(stock.stream().allMatch(cantidad -> cantidad > 0));
        System.out.println(stock.stream().noneMatch(cantidad -> cantidad < 0));
        System.out.println(Stream.<Integer>empty().allMatch(cantidad -> cantidad > 0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\ntrue\ntrue\n","stderr":"","status":0}

### findFirst y findAny
**Clave** `find`
**Definición** findFirst devuelve el primer elemento según el orden de encuentro, si existe. findAny puede devolver cualquiera de los elementos conservados.
**Búsqueda** findFirst Java, findAny Java, buscar primer valor, Optional stream
**Para recordar** Usa Optional para tratar el caso sin coincidencias. Elige findFirst si necesitas una posición concreta.
**Ver también** `lambdas/optional`, `streams/match`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Busca el primer código de una categoría y usa una alternativa
**Clave** `ejemplo`
**Objetivo** Busca el primer código de una categoría y usa una alternativa.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> codigos = Arrays.asList("P3", "H5", "P1");
        System.out.println(codigos.stream().filter(codigo -> codigo.startsWith("P"))
            .findFirst().orElse("ausente"));
        System.out.println(codigos.stream().filter(codigo -> codigo.startsWith("Z"))
            .findAny().orElse("ausente"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"P3\nausente\n","stderr":"","status":0}

### count, min y max
**Clave** `agregacion`
**Definición** count cuenta elementos. min y max usan un comparador y devuelven Optional porque la secuencia puede estar vacía.
**Búsqueda** Stream.count, Stream.min, Stream.max, agregación Java, mínimo y máximo
**Para recordar** Abre un stream por cada operación terminal y trata el caso sin mínimo ni máximo.
**Ver también** `streams/streams-primitivos`, `streams/reduce`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Cuenta lotes y determina sus cantidades extremas
**Clave** `ejemplo`
**Objetivo** Cuenta lotes y determina sus cantidades extremas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> lotes = Arrays.asList(8, 2, 5);
        System.out.println(lotes.stream().count());
        System.out.println(lotes.stream().min(Integer::compare).orElse(0));
        System.out.println(lotes.stream().max(Integer::compare).orElse(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\n2\n8\n","stderr":"","status":0}

### reduce
**Clave** `reduce`
**Definición** reduce combina los elementos para obtener un único valor. La variante con identidad ofrece un resultado incluso en vacío.
**Búsqueda** Stream.reduce, reducción Java, identidad, operación asociativa, combinar
**Para recordar** Usa una operación asociativa y una identidad neutra. Una identidad distinta de cero altera una suma.
**Ver también** `lambdas/operators`, `streams/parallel-streams`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Suma movimientos y comprueba la identidad en el caso vacío
**Clave** `ejemplo`
**Objetivo** Suma movimientos y comprueba la identidad en el caso vacío.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        System.out.println(Stream.of(-1, 3, -2, 2).reduce(0, Integer::sum));
        System.out.println(Stream.<Integer>empty().reduce(0, Integer::sum));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n0\n","stderr":"","status":0}

### collect y Collectors
**Clave** `collect`
**Definición** collect reúne elementos en un resultado. Los Collector predefinidos describen operaciones como unir texto, construir listas y agrupar.
**Búsqueda** Stream.collect, Collectors Java, joining, colector, reducción mutable
**Para recordar** Usa un colector que exprese el tipo de resultado. joining une texto con separadores y opcionalmente prefijo y sufijo.
**Ver también** `streams/grouping`, `streams/to-list`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html

#### Une códigos listos para mostrar
**Clave** `ejemplo`
**Objetivo** Une códigos listos para mostrar.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        String reporte = Stream.of("P1", "P3", "P5")
            .collect(Collectors.joining(" / ", "[", "]"));
        System.out.println(reporte);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[P1 / P3 / P5]\n","stderr":"","status":0}

### groupingBy y partitioningBy
**Clave** `grouping`
**Definición** groupingBy clasifica elementos en claves calculadas. partitioningBy separa dos grupos con claves booleanas.
**Búsqueda** groupingBy, partitioningBy, Collectors.counting, agrupar streams Java
**Para recordar** Añade un colector secundario si quieres contar o sumar en cada grupo. Usa una estructura con orden explícito para imprimir los grupos.
**Ver también** `streams/collect`, `colecciones/maps-ordenados`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html

#### Cuenta por prefijo y separa los códigos cortos del resto
**Clave** `ejemplo`
**Objetivo** Cuenta por prefijo y separa los códigos cortos del resto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> codigos = Arrays.asList("H5", "P123", "P1");
        Map<Character, Long> grupos = codigos.stream().collect(Collectors.groupingBy(
            codigo -> codigo.charAt(0), TreeMap::new, Collectors.counting()));
        Map<Boolean, List<String>> partes = codigos.stream().collect(
            Collectors.partitioningBy(codigo -> codigo.length() == 2));
        System.out.println(grupos);
        System.out.println(partes.get(true));
        System.out.println(partes.get(false));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"{H=1, P=2}\n[H5, P1]\n[P123]\n","stderr":"","status":0}

### toMap
**Clave** `to-map`
**Definición** Collectors.toMap calcula una clave y un valor por elemento. Cuando dos elementos generan la misma clave, la variante simple lanza IllegalStateException.
**Búsqueda** Collectors.toMap, clave duplicada Java, merge function, Map desde stream
**Para recordar** Si la repetición es válida, proporciona una función de mezcla. Si es un error de datos, conserva el rechazo.
**Ver también** `streams/grouping`, `colecciones/map-operaciones`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html

#### Cuenta códigos repetidos con una función de mezcla
**Clave** `ejemplo`
**Objetivo** Cuenta códigos repetidos con una función de mezcla.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Map;
import java.util.TreeMap;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> frecuencias = Stream.of("P2", "P1", "P2")
            .collect(Collectors.toMap(Function.identity(), codigo -> 1, Integer::sum, TreeMap::new));
        System.out.println(frecuencias);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"{P1=1, P2=2}\n","stderr":"","status":0}

### toList y mutabilidad
**Clave** `to-list`
**Definición** Stream.toList devuelve una lista no modificable desde Java 16. Collectors.toList no especifica el tipo concreto ni garantiza mutabilidad.
**Búsqueda** Stream.toList, Collectors.toList, toCollection, lista no modificable Java 16
**Para recordar** Si necesitas modificar la lista, pide una implementación concreta con Collectors.toCollection.
**Ver también** `colecciones/mutabilidad`, `streams/collect`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Compara una lista no modificable con una ArrayList elegida explícitamente
**Clave** `ejemplo`
**Objetivo** Compara una lista no modificable con una ArrayList elegida explícitamente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 16.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 16
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<String> fija = Stream.of("P1").toList();
        List<String> mutable = Stream.of("P1").collect(Collectors.toCollection(ArrayList::new));
        mutable.add("P2");
        try {
            fija.add("P2");
        } catch (UnsupportedOperationException error) {
            System.out.println(error.getClass().getSimpleName());
        }
        System.out.println(mutable);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"UnsupportedOperationException\n[P1, P2]\n","stderr":"","status":0}

### Streams primitivos
**Clave** `streams-primitivos`
**Definición** IntStream, LongStream y DoubleStream procesan primitivos. mapToInt y mapToLong convierten los elementos a la especialización numérica elegida.
**Búsqueda** IntStream, LongStream, DoubleStream, mapToLong, sum, streams primitivos
**Para recordar** Para totales monetarios en centavos, multiplica en long antes de acumular.
**Ver también** `streams/pipeline`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/LongStream.html

#### Calcula el valor inicial de las existencias en centavos
**Clave** `ejemplo`
**Objetivo** Calcula el valor inicial de las existencias en centavos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 16.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 16
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.List;

public class Main {
    record Producto(String id, String categoria, int precioCentavos, int stock) {}

    static List<Producto> productos() {
        return List.of(
            new Producto("P1", "papeleria", 1250, 4),
            new Producto("P2", "papeleria", 500, 0),
            new Producto("P3", "tecnologia", 3000, 2),
            new Producto("P4", "tecnologia", 3000, 1),
            new Producto("P5", "hogar", 0, 3)
        );
    }

    public static void main(String[] args) {
        long total = productos().stream()
            .mapToLong(producto -> (long) producto.precioCentavos() * producto.stock())
            .sum();
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14000\n","stderr":"","status":0}

### forEach y forEachOrdered
**Clave** `for-each`
**Definición** forEach aplica una acción a cada elemento y puede variar el orden en un stream paralelo. forEachOrdered respeta el orden de encuentro cuando existe.
**Búsqueda** Stream.forEach, forEachOrdered, orden de encuentro, salida ordenada Java
**Para recordar** Usa forEachOrdered al escribir una secuencia ordenada. Para construir colecciones, prefiere un colector.
**Ver también** `lambdas/consumer`, `streams/parallel-streams`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Imprime los códigos en orden incluso con ejecución paralela
**Clave** `ejemplo`
**Objetivo** Imprime los códigos en orden incluso con ejecución paralela.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        Stream.of("P3", "P1", "P2")
        .parallel()
        .forEachOrdered(System.out::println);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"P3\nP1\nP2\n","stderr":"","status":0}

### Lazy evaluation y reutilización
**Clave** `lazy-evaluation`
**Definición** Las operaciones intermedias se ejecutan bajo demanda al consumir el pipeline. Un stream consumido no está disponible para otra operación terminal.
**Búsqueda** lazy evaluation, evaluación perezosa Java, stream reutilizado, IllegalStateException
**Para recordar** Parte de la misma colección para crear un pipeline nuevo. Evita depender de efectos laterales en filter, map o peek.
**Nota** El contador solo muestra la evaluación en esta receta. La API permite que algunas operaciones terminales omitan etapas cuyo resultado no necesitan.
**Ver también** `streams/pipeline`, `streams/agregacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Observa la evaluación del filtro y el rechazo al reutilizar el stream
**Clave** `ejemplo`
**Objetivo** Observa la evaluación del filtro y el rechazo al reutilizar el stream.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        AtomicInteger visitas = new AtomicInteger();
        Stream<Integer> pipeline = Stream.of(3, 0, 4).filter(stock -> {
            visitas.incrementAndGet();
            return stock > 0;
        });
        System.out.println("antes " + visitas.get());
        System.out.println("cuenta " + pipeline.count());
        System.out.println("después " + visitas.get());
        try {
            pipeline.count();
        } catch (IllegalStateException error) {
            System.out.println(error.getClass().getSimpleName());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"antes 0\ncuenta 2\ndespués 3\nIllegalStateException\n","stderr":"","status":0}

### Parallel streams
**Clave** `parallel-streams`
**Definición** Un stream paralelo puede repartir trabajo entre hilos. Las reducciones correctas necesitan operaciones compatibles con la combinación de resultados parciales.
**Búsqueda** parallel stream Java, parallelStream, reducción paralela, asociatividad
**Para recordar** Evita estado mutable compartido. Mide con tus datos antes de escoger paralelismo por rendimiento.
**Ver también** `streams/reduce`, `streams/for-each`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Compara la suma secuencial con una suma paralela
**Clave** `ejemplo`
**Objetivo** Compara la suma secuencial con una suma paralela.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.stream.LongStream;

public class Main {
    public static void main(String[] args) {
        long secuencial = LongStream.rangeClosed(1, 1000).sum();
        long paralelo = LongStream.rangeClosed(1, 1000).parallel().sum();
        System.out.println(secuencial);
        System.out.println(secuencial == paralelo);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"500500\ntrue\n","stderr":"","status":0}

### Equivalencia imperativa
**Clave** `imperativo`
**Definición** Un bucle y un stream pueden expresar el mismo filtro y acumulación. Cada forma permite explicar la misma operación con un nivel distinto de detalle.
**Búsqueda** stream vs bucle, equivalencia imperativa, for Java, suma inventario
**Para recordar** Compara resultados con los mismos datos. Mantén explícito el orden si el resultado depende de él.
**Ver también** `streams/pipeline`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html

#### Comprueba que el bucle y el pipeline calculan el mismo inventario
**Clave** `ejemplo`
**Objetivo** Comprueba que el bucle y el pipeline calculan el mismo inventario.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 16.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 16
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.List;

public class Main {
    record Producto(String id, String categoria, int precioCentavos, int stock) {}

    static List<Producto> productos() {
        return List.of(
            new Producto("P1", "papeleria", 1250, 4),
            new Producto("P2", "papeleria", 500, 0),
            new Producto("P3", "tecnologia", 3000, 2),
            new Producto("P4", "tecnologia", 3000, 1),
            new Producto("P5", "hogar", 0, 3)
        );
    }

    public static void main(String[] args) {
        List<Producto> datos = productos();
        long imperativo = 0;
        for (Producto producto : datos) {
            imperativo += (long) producto.precioCentavos() * producto.stock();
        }
        long funcional = datos.stream()
            .mapToLong(producto -> (long) producto.precioCentavos() * producto.stock())
            .sum();
        System.out.println(imperativo);
        System.out.println(imperativo == funcional);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14000\ntrue\n","stderr":"","status":0}

## APIs de uso general
**Clave** `apis`

### Definición
**Clave** `definicion`
**Definición** La biblioteca estándar de Java ofrece tipos y operaciones de propósito general para números, fechas, texto y validación.
**Búsqueda** biblioteca estándar Java, API Java, java.base, números y fechas
**Para recordar** Revisa el contrato y la versión mínima de la API. Decide si necesitas un número exacto, un instante o una fecha de calendario.
**Ver también** `apis/math`, `apis/fecha-hora`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/index.html

#### Combina una fecha y un cálculo de capacidad de la biblioteca estándar
**Clave** `ejemplo`
**Objetivo** Combina una fecha y un cálculo de capacidad de la biblioteca estándar.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate inventario = LocalDate.of(2024, 4, 3);
        int pendientes = Math.max(0, 3 - 4);
        System.out.println(inventario.plusDays(1));
        System.out.println(pendientes);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2024-04-04\n0\n","stderr":"","status":0}

### Math
**Clave** `math`
**Definición** Math agrupa métodos estáticos para operaciones numéricas, redondeos y comprobaciones de operaciones exactas.
**Búsqueda** Math Java, addExact, floorDiv, Math.max, redondeo
**Para recordar** Usa addExact si el desbordamiento debe producir una excepción. floorDiv redondea hacia abajo en la división entera.
**Ver también** `operadores/aritmeticos`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html

#### Compara una división hacia abajo y detecta un desbordamiento
**Clave** `ejemplo`
**Objetivo** Compara una división hacia abajo y detecta un desbordamiento.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.floorDiv(-7, 3));
        try {
            Math.addExact(Integer.MAX_VALUE, 1);
        } catch (ArithmeticException error) {
            System.out.println("desbordamiento");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-3\ndesbordamiento\n","stderr":"","status":0}

### BigInteger
**Clave** `big-integer`
**Definición** BigInteger representa enteros de precisión arbitraria mediante objetos inmutables, con el tamaño limitado por los recursos disponibles.
**Búsqueda** BigInteger Java, entero grande, precisión arbitraria, longValueExact
**Para recordar** Guarda el resultado que devuelve cada operación. Usa longValueExact cuando necesites detectar un valor fuera del rango de long.
**Ver también** `apis/big-decimal`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigInteger.html

#### Eleva un valor más allá del rango de long
**Clave** `ejemplo`
**Objetivo** Eleva un valor más allá del rango de long.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.math.BigInteger;

public class Main {
    public static void main(String[] args) {
        BigInteger base = new BigInteger("10000000000");
        BigInteger cuadrado = base.pow(2);
        System.out.println(cuadrado);
        System.out.println(cuadrado.compareTo(BigInteger.valueOf(Long.MAX_VALUE)) > 0);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"100000000000000000000\ntrue\n","stderr":"","status":0}

### BigDecimal y RoundingMode
**Clave** `big-decimal`
**Definición** BigDecimal representa valores decimales exactos. Una división puede requerir una escala y un modo de redondeo para obtener un decimal finito.
**Búsqueda** BigDecimal Java, RoundingMode, escala, redondeo HALF_UP, precisión decimal
**Para recordar** Construye a partir de texto si la entrada es decimal. equals compara valor y escala, y compareTo compara el valor numérico.
**Ver también** `apis/big-integer`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html

#### Suma decimales de texto y redondea una división
**Clave** `ejemplo`
**Objetivo** Suma decimales de texto y redondea una división.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        BigDecimal suma = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        BigDecimal otraEscala = new BigDecimal("0.30");
        System.out.println(suma);
        System.out.println(suma.compareTo(otraEscala));
        System.out.println(suma.equals(otraEscala));
        System.out.println(BigDecimal.ONE.divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_UP));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0.3\n0\nfalse\n0.33\n","stderr":"","status":0}

### Random con semilla
**Clave** `random`
**Definición** Random produce una secuencia seudoaleatoria. Con la misma semilla y las mismas llamadas, dos instancias de Random producen la misma secuencia.
**Búsqueda** Random Java, semilla, reproducibilidad, nextInt, pseudoaleatorio
**Para recordar** Fija una semilla para repetir un ejercicio. Para secretos y otros usos criptográficos, usa SecureRandom.
**Ver también** `pruebas/casos-limite`, `bucles/for`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html

#### Repite diez extracciones con dos generadores de la misma semilla
**Clave** `ejemplo`
**Objetivo** Repite diez extracciones con dos generadores de la misma semilla.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random primera = new Random(42);
        Random segunda = new Random(42);
        boolean iguales = true;
        for (int i = 0; i < 10; i++) {
            iguales &= primera.nextInt(100) == segunda.nextInt(100);
        }
        System.out.println(iguales);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n","stderr":"","status":0}

### LocalDate y LocalTime
**Clave** `fecha-hora`
**Definición** LocalDate representa una fecha de calendario y LocalTime una hora del día. Cada tipo carece de zona horaria y conserva su valor al aplicar operaciones.
**Búsqueda** LocalDate, LocalTime, fecha Java, hora Java, año bisiesto, plusDays
**Para recordar** Usa objetos separados cuando el dato sea solo una fecha o una hora. Fija los valores en los ejemplos para repetir los resultados.
**Ver también** `apis/instantes-zonas`, `apis/duracion-periodo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDate.html

#### Cruza el fin de febrero bisiesto y suma minutos
**Clave** `ejemplo`
**Objetivo** Cruza el fin de febrero bisiesto y suma minutos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalDate bisiesto = LocalDate.of(2024, 2, 29);
        LocalTime apertura = LocalTime.of(9, 50);
        System.out.println(bisiesto.plusDays(1));
        System.out.println(apertura.plusMinutes(15));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2024-03-01\n10:05\n","stderr":"","status":0}

### Instant, ZoneId y ZonedDateTime
**Clave** `instantes-zonas`
**Definición** Instant representa un punto en la línea temporal. ZoneId identifica la zona y sus reglas. ZonedDateTime expresa el instante con fecha y hora de esa zona.
**Búsqueda** Instant Java, ZoneId, ZonedDateTime, zona horaria, UTC, atZone
**Para recordar** Para mostrar la hora local de un instante, indica la zona explícitamente.
**Ver también** `apis/fecha-hora`, `apis/duracion-periodo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/ZonedDateTime.html

#### Representa el mismo instante en UTC y Tokio
**Clave** `ejemplo`
**Objetivo** Representa el mismo instante en UTC y Tokio.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        Instant fecha = Instant.parse("2024-01-15T12:00:00Z");
        ZonedDateTime tokio = fecha.atZone(ZoneId.of("Asia/Tokyo"));
        System.out.println(fecha);
        System.out.println(tokio.getHour());
        System.out.println(tokio.toInstant().equals(fecha));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2024-01-15T12:00:00Z\n21\ntrue\n","stderr":"","status":0}

### Duration y Period
**Clave** `duracion-periodo`
**Definición** Duration mide tiempo en segundos y nanosegundos. Period expresa años, meses y días del calendario.
**Búsqueda** Duration Java, Period Java, lapso, calendario, duraciones y periodos
**Para recordar** Elige Duration para intervalos de reloj y Period para plazos de calendario. Un mes depende de la fecha de partida.
**Ver también** `apis/fecha-hora`, `apis/instantes-zonas`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/package-summary.html

#### Aplica un mes de calendario y una duración de reloj
**Clave** `ejemplo`
**Objetivo** Aplica un mes de calendario y una duración de reloj.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.Period;

public class Main {
    public static void main(String[] args) {
        LocalDate fecha = LocalDate.of(2024, 1, 31);
        LocalTime hora = LocalTime.of(8, 0);
        System.out.println(fecha.plus(Period.ofMonths(1)));
        System.out.println(hora.plus(Duration.ofMinutes(90)));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2024-02-29\n09:30\n","stderr":"","status":0}

### DateTimeFormatter
**Clave** `date-time-formatter`
**Definición** DateTimeFormatter analiza y formatea fechas y horas. Un patrón determina los campos y su presentación.
**Búsqueda** DateTimeFormatter, formato de fecha Java, patrón uuuu, ResolverStyle.STRICT
**Para recordar** Usa uuuu para el año proléptico y ResolverStyle.STRICT cuando quieras rechazar fechas fuera del calendario real.
**Ver también** `apis/fecha-hora`, `apis/locale-formato`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/format/DateTimeFormatter.html

#### Lee una fecha con un patrón estricto y emite una fecha ISO
**Clave** `ejemplo`
**Objetivo** Lee una fecha con un patrón estricto y emite una fecha ISO.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.format.ResolverStyle;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter formato = DateTimeFormatter.ofPattern("dd/MM/uuuu", Locale.ROOT)
            .withResolverStyle(ResolverStyle.STRICT);
        System.out.println(LocalDate.parse("29/02/2024", formato));
        try {
            LocalDate.parse("29/02/2023", formato);
        } catch (DateTimeParseException error) {
            System.out.println("fecha inválida");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2024-02-29\nfecha inválida\n","stderr":"","status":0}

### Locale y NumberFormat
**Clave** `locale-formato`
**Definición** Locale identifica una configuración regional. NumberFormat usa esa configuración para presentar números y monedas.
**Búsqueda** Locale Java, NumberFormat, formato moneda, separador decimal, Locale.US
**Para recordar** Elige la región de la persona para visualizar. Para un archivo de datos, fija un formato independiente del idioma del sistema.
**Ver también** `consola/printf`, `apis/big-decimal`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/text/NumberFormat.html

#### Presenta un importe con dos configuraciones regionales
**Clave** `ejemplo`
**Objetivo** Presenta un importe con dos configuraciones regionales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.text.NumberFormat;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        System.out.println(NumberFormat.getNumberInstance(Locale.US).format(1234.5));
        System.out.println(NumberFormat.getNumberInstance(Locale.GERMANY).format(1234.5));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1,234.5\n1.234,5\n","stderr":"","status":0}

### Objects.requireNonNull
**Clave** `objects`
**Definición** Objects.requireNonNull devuelve su argumento si tiene valor. Si recibe null lanza NullPointerException con el mensaje opcional.
**Búsqueda** Objects.requireNonNull, NullPointerException Java, referencias obligatorias, precondición null
**Para recordar** Úsalo para expresar precondiciones de referencias obligatorias. Si la ausencia es válida, modélala en el contrato.
**Ver también** `tipos-variables/referencias-null`, `excepciones/validacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Objects.html#requireNonNull(T,java.lang.String)

#### Acepta una referencia válida y muestra el fallo de una referencia ausente
**Clave** `ejemplo`
**Objetivo** Acepta una referencia válida y muestra el fallo de una referencia ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        System.out.println(Objects.requireNonNull("P1", "falta código"));
        try {
            Objects.requireNonNull(null, "falta código");
        } catch (NullPointerException error) {
            System.out.println(error.getMessage());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"P1\nfalta código\n","stderr":"","status":0}

## Archivos y flujos de E/S
**Clave** `archivos`

### Definición
**Clave** `definicion`
**Definición** Java distingue rutas, operaciones sobre archivos y flujos de entrada y salida. Los flujos manejan bytes o caracteres según la necesidad.
**Búsqueda** archivos Java, E/S, I/O, Path, Files, bytes y texto
**Para recordar** Define si el dato es texto o binario. Para texto indica la codificación y cierra los flujos que abras.
**Ver también** `archivos/path-files`, `archivos/leer-texto`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Crea un archivo de texto y comprueba su tamaño
**Clave** `ejemplo`
**Objetivo** Crea un archivo de texto y comprueba su tamaño.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos esperados** {"estado.txt":"listo\n"}

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) throws IOException {
        Path ruta = Paths.get("estado.txt");
        Files.write(ruta, "listo\n".getBytes(StandardCharsets.UTF_8));
        System.out.println(Files.size(ruta));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Path y Files
**Clave** `path-files`
**Definición** Path representa una ruta y aporta operaciones como resolve. Files realiza operaciones que consultan o modifican el sistema de archivos.
**Búsqueda** Path Java, Files Java, resolver ruta, resolve, normalize, isRegularFile
**Para recordar** Resuelve los nombres relativos desde un directorio conocido. La creación de Path por sí sola no crea ni abre un archivo.
**Ver también** `archivos/leer-texto`, `archivos/directorios`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Path.html

#### Compone una ruta relativa y localiza el archivo descargado
**Clave** `ejemplo`
**Objetivo** Compone una ruta relativa y localiza el archivo descargado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos de entrada** ["datos/productos.csv"]

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) {
        Path carpeta = Paths.get("datos");
        Path entrada = carpeta.resolve("productos.csv");
        System.out.println(entrada.getFileName());
        System.out.println(Files.isRegularFile(entrada));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"productos.csv\ntrue\n","stderr":"","status":0}

### Leer texto UTF-8
**Clave** `leer-texto`
**Definición** Files.readString convierte un archivo completo a texto desde Java 11. Para entradas grandes conviene un lector progresivo.
**Búsqueda** Files.readString, leer archivo Java, UTF-8, codificación, letras acentuadas
**Para recordar** Indica UTF-8 cuando esa sea la codificación del archivo. Usa la copia descargable para verificar acentos y saltos de línea.
**Ver también** `archivos/buffered`, `archivos/caracteres`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Lee un texto UTF-8 con dos etiquetas
**Clave** `ejemplo`
**Objetivo** Lee un texto UTF-8 con dos etiquetas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos de entrada** ["datos/etiquetas.txt"]

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        Path ruta = Path.of("datos", "etiquetas.txt");
        String texto = Files.readString(ruta, StandardCharsets.UTF_8);
        System.out.print(texto);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Lápices\nCafé\n","stderr":"","status":0}

### Escribir y añadir texto
**Clave** `escribir-texto`
**Definición** Files.writeString escribe texto usando una codificación explícita. APPEND conserva el contenido y añade datos al final.
**Búsqueda** Files.writeString, escribir texto Java, append, StandardOpenOption, UTF-8
**Para recordar** Elige las opciones de apertura antes de escribir. La escritura por defecto crea el archivo o reemplaza su contenido.
**Ver también** `archivos/leer-texto`, `archivos/buffered`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Crea un registro y agrega una línea con caracteres UTF-8
**Clave** `ejemplo`
**Objetivo** Crea un registro y agrega una línea con caracteres UTF-8.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos esperados** {"registro.txt":"Inicio\nLlegó café\n"}

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;

public class Main {
    public static void main(String[] args) throws IOException {
        Path registro = Path.of("registro.txt");
        Files.writeString(registro, "Inicio\n", StandardCharsets.UTF_8);
        Files.writeString(registro, "Llegó café\n", StandardCharsets.UTF_8, StandardOpenOption.APPEND);
        System.out.print(Files.readString(registro, StandardCharsets.UTF_8));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Inicio\nLlegó café\n","stderr":"","status":0}

### BufferedReader y BufferedWriter
**Clave** `buffered`
**Definición** BufferedReader lee caracteres con un búfer y ofrece readLine. BufferedWriter agrupa escrituras de texto antes de enviarlas al destino.
**Búsqueda** BufferedReader Java, BufferedWriter, readLine, búfer, leer por línea
**Para recordar** Declara ambos flujos en try-with-resources. Define el salto de línea explícito si tu formato debe usar LF.
**Ver también** `archivos/caracteres`, `excepciones/try-with-resources`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Prefija las líneas de un archivo UTF-8 y escribe una copia nueva
**Clave** `ejemplo`
**Objetivo** Prefija las líneas de un archivo UTF-8 y escribe una copia nueva.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos de entrada** ["datos/etiquetas.txt"]
**Archivos esperados** {"etiquetas-numeradas.txt":"1. Lápices\n2. Café\n"}

```java
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) throws IOException {
        Path origen = Paths.get("datos", "etiquetas.txt");
        Path destino = Paths.get("etiquetas-numeradas.txt");
        int numero = 0;
        try (BufferedReader lector = Files.newBufferedReader(origen, StandardCharsets.UTF_8);
             BufferedWriter escritor = Files.newBufferedWriter(destino, StandardCharsets.UTF_8)) {
            for (String linea; (linea = lector.readLine()) != null;) {
                escritor.write(++numero + ". " + linea);
                escritor.write('\n');
            }
        }
        System.out.println(numero);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n","stderr":"","status":0}

### InputStream y OutputStream
**Clave** `bytes`
**Definición** InputStream lee bytes y OutputStream los escribe. Una lectura individual usa un int para distinguir los valores de byte del indicador -1 de fin.
**Búsqueda** InputStream Java, OutputStream Java, copia binaria, bytes, read devuelve -1
**Para recordar** Conserva bytes sin decodificarlos cuando copies un archivo binario. Atiende la longitud real devuelta por read.
**Ver también** `archivos/caracteres`, `archivos/buffered`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/InputStream.html

#### Copia una muestra binaria y comprueba sus bytes
**Clave** `ejemplo`
**Objetivo** Copia una muestra binaria y comprueba sus bytes.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos de entrada** ["datos/muestra.bin"]
**Archivos esperados** {"copia.bin":[0,65,128,255]}

```java
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) throws IOException {
        byte[] buffer = new byte[4];
        int copiados = 0;
        try (InputStream fuente = Files.newInputStream(Paths.get("datos", "muestra.bin"));
             OutputStream destino = Files.newOutputStream(Paths.get("copia.bin"))) {
            for (int n; (n = fuente.read(buffer)) != -1;) {
                destino.write(buffer, 0, n);
                copiados += n;
            }
        }
        System.out.println(copiados);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Reader y Writer
**Clave** `caracteres`
**Definición** Reader y Writer manejan caracteres. InputStreamReader y OutputStreamWriter enlazan esos flujos con bytes mediante una codificación.
**Búsqueda** Reader Java, Writer, InputStreamReader, OutputStreamWriter, codificar UTF-8
**Para recordar** Indica la misma codificación al convertir en ambas direcciones si necesitas recuperar el texto original.
**Ver también** `archivos/bytes`, `archivos/leer-texto`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/InputStreamReader.html

#### Convierte caracteres a UTF-8 y recupera el primer carácter
**Clave** `ejemplo`
**Objetivo** Convierte caracteres a UTF-8 y recupera el primer carácter.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.io.Reader;
import java.io.Writer;
import java.nio.charset.StandardCharsets;

public class Main {
    public static void main(String[] args) throws IOException {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        try (Writer escritor = new OutputStreamWriter(bytes, StandardCharsets.UTF_8)) {
            escritor.write("Ñ");
        }
        try (Reader lector = new InputStreamReader(
            new ByteArrayInputStream(bytes.toByteArray()), StandardCharsets.UTF_8)) {
            System.out.println(bytes.size());
            System.out.println((char) lector.read());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\nÑ\n","stderr":"","status":0}

### Directorios y archivos temporales
**Clave** `directorios`
**Definición** Files.createDirectories crea los directorios que faltan. createTempDirectory genera un directorio único para archivos de corta vida.
**Búsqueda** Files.createDirectories, createTempDirectory, directorio temporal Java, deleteIfExists
**Para recordar** Limpia los archivos temporales que produzcas. Elimina el contenido antes de eliminar su directorio.
**Ver también** `archivos/path-files`, `excepciones/finally`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Crea un directorio temporal local y elimina su contenido
**Clave** `ejemplo`
**Objetivo** Crea un directorio temporal local y elimina su contenido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) throws IOException {
        Path carpeta = Files.createTempDirectory(Paths.get("."), "inventario-");
        Path registro = carpeta.resolve("reporte.txt");
        try {
            Files.write(registro, new byte[]{7});
            System.out.println(Files.exists(registro));
        } finally {
            Files.deleteIfExists(registro);
            Files.deleteIfExists(carpeta);
        }
        System.out.println(Files.exists(carpeta));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\n","stderr":"","status":0}

### Files.lines y cierre
**Clave** `files-lines`
**Definición** Files.lines devuelve un stream perezoso que mantiene abierto el archivo. Las operaciones terminales consumen líneas, y el cierre del stream libera su recurso.
**Búsqueda** Files.lines, Stream<String>, cierre stream de archivo, onClose, UTF-8
**Para recordar** Usa try-with-resources alrededor del stream, aunque la operación terminal sea corta.
**Ver también** `excepciones/try-with-resources`, `streams/lazy-evaluation`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Cuenta las líneas y observa el cierre del stream
**Clave** `ejemplo`
**Objetivo** Cuenta las líneas y observa el cierre del stream.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos de entrada** ["datos/etiquetas.txt"]

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        try (Stream<String> lineas = Files.lines(
            Paths.get("datos", "etiquetas.txt"), StandardCharsets.UTF_8)
            .onClose(() -> System.out.println("cerrado"))) {
            System.out.println(lineas.count());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\ncerrado\n","stderr":"","status":0}

### CSV sencillo y validación
**Clave** `csv`
**Definición** Este CSV didáctico separa campos simples con comas. Lee los dos archivos en UTF-8, valida sus filas y aplica los movimientos en orden de fecha.
**Búsqueda** CSV Java, inventario semilla, validar filas CSV, stock, movimientos UTF-8
**Para recordar** Conserva los campos vacíos con split(",", -1). Para comillas, comas dentro de campos y saltos de línea internos, utiliza un parser de CSV.
**Nota** Los CSV son copias de la semilla. El programa rechaza fechas desordenadas, claves repetidas y cantidades no válidas. Solo imprime los totales cuando ha validado toda la entrada.
**Ver también** `streams/pipeline`, `apis/fecha-hora`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html

#### Calcula el valor antes y después de los movimientos de inventario
**Clave** `ejemplo`
**Objetivo** Calcula el valor antes y después de los movimientos de inventario.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`
**Archivos de entrada** ["datos/productos.csv","datos/movimientos.csv"]

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class Main {
    static String[] campos(String linea) {
        String[] campos = linea.split(",", -1);
        if (campos.length != 4 || linea.indexOf('"') >= 0) {
            throw new IllegalArgumentException("fila inválida");
        }
        return campos;
    }

    static long valor(Map<String, Integer> precios, Map<String, Integer> stock) {
        long total = 0;
        for (Map.Entry<String, Integer> producto : precios.entrySet()) {
            total += (long) producto.getValue() * stock.get(producto.getKey());
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        Map<String, Integer> precios = new LinkedHashMap<>();
        Map<String, Integer> stock = new LinkedHashMap<>();
        List<String> productos = Files.readAllLines(Path.of("datos", "productos.csv"), StandardCharsets.UTF_8);
        List<String> movimientos = Files.readAllLines(Path.of("datos", "movimientos.csv"), StandardCharsets.UTF_8);
        if (productos.isEmpty() || !productos.get(0).equals("id,categoria,precioCentavos,stock")
            || movimientos.isEmpty() || !movimientos.get(0).equals("id,productoId,delta,fecha")) {
            throw new IllegalArgumentException("encabezados inválidos");
        }

        for (String linea : productos.subList(1, productos.size())) {
            String[] campos = campos(linea);
            int precio = Integer.parseInt(campos[2]);
            int cantidad = Integer.parseInt(campos[3]);
            if (!campos[0].matches("P[0-9]+") || campos[1].isBlank()
                || precio < 0 || cantidad < 0 || precios.containsKey(campos[0])) {
                throw new IllegalArgumentException("producto inválido");
            }
            precios.put(campos[0], precio);
            stock.put(campos[0], cantidad);
        }

        long inicial = valor(precios, stock);
        LocalDate anterior = LocalDate.MIN;
        Set<String> ids = new HashSet<>();
        for (String linea : movimientos.subList(1, movimientos.size())) {
            String[] campos = campos(linea);
            int delta = Integer.parseInt(campos[2]);
            LocalDate fecha = LocalDate.parse(campos[3]);
            Integer disponibles = stock.get(campos[1]);
            if (!campos[0].matches("M[0-9]+") || !ids.add(campos[0])
                || disponibles == null || delta == 0 || fecha.isBefore(anterior)) {
                throw new IllegalArgumentException("movimiento inválido");
            }
            int nuevo = Math.addExact(disponibles, delta);
            if (nuevo < 0) {
                throw new IllegalArgumentException("stock insuficiente");
            }
            stock.put(campos[1], nuevo);
            anterior = fecha;
        }
        System.out.println(inicial);
        System.out.println(valor(precios, stock));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14000\n10750\n","stderr":"","status":0}

### Serialización y límites de confianza
**Clave** `serializacion`
**Definición** ObjectOutputStream y ObjectInputStream permiten guardar y recuperar un grafo serializable. El flujo conserva información sobre las clases de origen.
**Búsqueda** Serializable Java, ObjectInputStream, ObjectOutputStream, deserialización, ObjectInputFilter
**Para recordar** Deserializa solo datos de origen confiable. Para intercambiar datos entre aplicaciones, prefiere un formato con esquema y valida su contenido.
**Nota** El ejemplo solo lee su propia salida. El filtro acota el grafo que necesita este caso y complementa la comprobación del origen.
**Ver también** `archivos/bytes`, `clases-objetos/inmutabilidad`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/ObjectInputFilter.html

#### Reconstruye un valor propio desde bytes producidos en memoria
**Clave** `ejemplo`
**Objetivo** Reconstruye un valor propio desde bytes producidos en memoria.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputFilter;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    static final class Lote implements Serializable {
        private static final long serialVersionUID = 1L;
        final int unidades;

        Lote(int unidades) {
            this.unidades = unidades;
        }
    }

    public static void main(String[] args) throws IOException, ClassNotFoundException {
        ByteArrayOutputStream datos = new ByteArrayOutputStream();
        try (ObjectOutputStream salida = new ObjectOutputStream(datos)) {
            salida.writeObject(new Lote(7));
        }
        try (ObjectInputStream entrada = new ObjectInputStream(new ByteArrayInputStream(datos.toByteArray()))) {
            entrada.setObjectInputFilter(info -> {
                if (info.depth() > 2 || info.references() > 4) {
                    return ObjectInputFilter.Status.REJECTED;
                }
                Class<?> tipo = info.serialClass();
                if (tipo == null) {
                    return ObjectInputFilter.Status.UNDECIDED;
                }
                return tipo == Lote.class ? ObjectInputFilter.Status.ALLOWED : ObjectInputFilter.Status.REJECTED;
            });
            Lote recuperado = (Lote) entrada.readObject();
            System.out.println(recuperado.unidades);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

## Paquetes, módulos y distribución
**Clave** `paquetes-modulos`

### Definición
**Clave** `definicion`
**Definición** Un paquete organiza tipos bajo un nombre cualificado. Un módulo agrupa paquetes y declara dependencias y accesos.
**Búsqueda** paquetes Java, módulos Java, package, JPMS, organización de clases
**Para recordar** Usa nombres de paquete que eviten colisiones. Para un proyecto modular, declara qué paquetes ofrece a otros módulos.
**Ver también** `paquetes-modulos/package`, `paquetes-modulos/jpms`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html

#### Muestra el nombre cualificado de un tipo de la biblioteca estándar
**Clave** `ejemplo`
**Objetivo** Muestra el nombre cualificado de un tipo de la biblioteca estándar.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(java.util.ArrayList.class.getName());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"java.util.ArrayList\n","stderr":"","status":0}

### package
**Clave** `package`
**Definición** Una declaración package fija el paquete de los tipos de la unidad fuente. El compilador usa ese nombre y el tipo para organizar la salida de clases.
**Búsqueda** package Java, declarar paquete, paquete con nombre, ruta src
**Para recordar** Coloca los archivos bajo directorios que correspondan al paquete. Invoca la clase con su nombre cualificado.
**Ver también** `paquetes-modulos/import`, `paquetes-modulos/classpath`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.4

#### Usa una clase declarada en otro paquete y muestra su nombre
**Clave** `paquete-basico`
**Objetivo** Usa una clase declarada en otro paquete y muestra su nombre.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `src/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** classpath

```java
package demo.app;

import demo.datos.Caja;

public class Main {
    public static void main(String[] args) {
        Caja caja = new Caja(4);
        System.out.println(caja.getClass().getName());
    }
}
```

```java src/demo/datos/Caja.java
package demo.datos;

public final class Caja {
    private final int stock;

    public Caja(int stock) {
        this.stock = stock;
    }

    public int stock() {
        return stock;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java
java -cp out demo.app.Main
```

**Resultado esperado** {"stdout":"demo.datos.Caja\n","stderr":"","status":0}

### import e import static
**Clave** `import`
**Definición** import permite escribir un nombre simple para un tipo accesible. import static permite usar el nombre simple de un miembro estático.
**Búsqueda** import Java, import static, importar clase, nombre simple, nombre cualificado
**Para recordar** Evita imports ambiguos. Usa el nombre cualificado cuando dos tipos tengan el mismo nombre simple.
**Ver también** `paquetes-modulos/package`, `metodos/static`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.5

#### Usa un import de tipo y otro de una operación estática
**Clave** `ejemplo`
**Objetivo** Usa un import de tipo y otro de una operación estática.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;
import java.util.List;

import static java.lang.Math.max;

public class Main {
    public static void main(String[] args) {
        List<Integer> lotes = Arrays.asList(4, 8);
        System.out.println(max(lotes.get(0), lotes.get(1)));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"8\n","stderr":"","status":0}

### Classpath y nombres cualificados
**Clave** `classpath`
**Definición** El classpath indica raíces o archivos JAR donde el cargador busca clases. Cada ruta a un .class corresponde al nombre cualificado del tipo.
**Búsqueda** classpath Java, java -cp, nombre cualificado, raíz de clases, -d out
**Para recordar** Con javac -d out y java -cp out, indica out como raíz. El lanzador recibe demo.app.Main con puntos.
**Ver también** `paquetes-modulos/multifichero`, `paquetes-modulos/module-path`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Lanza una clase de un paquete desde la raíz de clases compiladas
**Clave** `nombre-clase`
**Objetivo** Lanza una clase de un paquete desde la raíz de clases compiladas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `src/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** classpath

```java
package demo.app;

import demo.datos.Caja;

public class Main {
    public static void main(String[] args) {
        Caja caja = new demo.datos.Caja(5);
        System.out.println(Main.class.getName() + " " + caja.stock());
    }
}
```

```java src/demo/datos/Caja.java
package demo.datos;

public final class Caja {
    private final int stock;

    public Caja(int stock) {
        this.stock = stock;
    }

    public int stock() {
        return stock;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java
java -cp out demo.app.Main
```

**Resultado esperado** {"stdout":"demo.app.Main 5\n","stderr":"","status":0}

### Compilación multifichero
**Clave** `multifichero`
**Definición** javac puede compilar varias unidades a la vez y resolver sus dependencias mientras las analiza. -d separa los .class de las fuentes.
**Búsqueda** compilar varios archivos Java, javac dos clases, proyecto multifichero, compilación
**Para recordar** Compila desde la raíz del proyecto, indicando todos los archivos de la receta y un directorio de salida.
**Ver también** `paquetes-modulos/classpath`, `paquetes-modulos/jar`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html

#### Compila dos paquetes y consulta el stock desde la clase principal
**Clave** `compilar-dos-clases`
**Objetivo** Compila dos paquetes y consulta el stock desde la clase principal.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `src/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** classpath

```java
package demo.app;

import demo.datos.Caja;

public class Main {
    public static void main(String[] args) {
        Caja caja = new Caja(12);
        System.out.println("stock " + caja.stock());
    }
}
```

```java src/demo/datos/Caja.java
package demo.datos;

public final class Caja {
    private final int stock;

    public Caja(int stock) {
        this.stock = stock;
    }

    public int stock() {
        return stock;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java
java -cp out demo.app.Main
```

**Resultado esperado** {"stdout":"stock 12\n","stderr":"","status":0}

### JAR y manifest
**Clave** `jar`
**Definición** Un JAR agrupa archivos de clase y recursos. Un manifiesto con Main-Class identifica el punto de entrada de un JAR ejecutable.
**Búsqueda** JAR Java, manifest, Main-Class, jar --create, java -jar
**Para recordar** Empaqueta las clases desde su raíz con -C out. Usa java -jar para iniciar la clase que indica el manifiesto.
**Ver también** `paquetes-modulos/multifichero`, `paquetes-modulos/module-path`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/jar.html

#### Empaqueta dos clases y ejecuta el JAR
**Clave** `jar-ejecutable`
**Objetivo** Empaqueta dos clases y ejecuta el JAR.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `src/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** jar

```java
package demo.app;

import demo.datos.Caja;

public class Main {
    public static void main(String[] args) {
        System.out.println("JAR " + new Caja(7).stock());
    }
}
```

```java src/demo/datos/Caja.java
package demo.datos;

public final class Caja {
    private final int stock;

    public Caja(int stock) {
        this.stock = stock;
    }

    public int stock() {
        return stock;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java
jar --create --file ejemplo.jar --main-class demo.app.Main -C out .
java -jar ejemplo.jar
```

**Resultado esperado** {"stdout":"JAR 7\n","stderr":"","status":0}

### module-info.java y JPMS
**Clave** `jpms`
**Definición** JPMS define módulos con nombres y relaciones explícitas. module-info.java describe las dependencias y la API visible del módulo.
**Búsqueda** JPMS Java, module-info.java, módulos Java 9, módulo nombrado
**Para recordar** Cada raíz de módulo tiene su descriptor. Compila los módulos juntos con --module-source-path y usa sus nombres para ejecutarlos.
**Ver también** `paquetes-modulos/directivas`, `paquetes-modulos/module-path`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.7

#### Compila dos módulos y comprueba el nombre del módulo de arranque
**Clave** `modulos-nombrados`
**Objetivo** Compila dos módulos y comprueba el nombre del módulo de arranque.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `src/demo.app/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** module
**Módulo** `demo.app`

```java
package demo.app;

import demo.api.Inventario;

public class Main {
    public static void main(String[] args) {
        System.out.println(Main.class.getModule().getName());
        System.out.println(Inventario.stock());
    }
}
```

```java src/demo.app/module-info.java
module demo.app {
    requires demo.lib;
}
```

```java src/demo.lib/module-info.java
module demo.lib {
    exports demo.api;
    opens demo.oculto to demo.app;
}
```

```java src/demo.lib/demo/api/Inventario.java
package demo.api;

public final class Inventario {
    private Inventario() {}

    public static int stock() {
        return 8;
    }
}
```

```java src/demo.lib/demo/oculto/Secreto.java
package demo.oculto;

public final class Secreto {
    private static final String ETIQUETA = "interno";
}
```

```bash
javac --release 21 -encoding UTF-8 -d out --module-source-path src src/demo.app/demo/app/Main.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java
java --module-path out -m demo.app/demo.app.Main
```

**Resultado esperado** {"stdout":"demo.app\n8\n","stderr":"","status":0}

### requires, exports y opens
**Clave** `directivas`
**Definición** requires declara lectura de otro módulo. exports habilita el acceso a los tipos públicos del paquete. opens permite acceso reflexivo en ejecución.
**Búsqueda** requires Java, exports JPMS, opens qualified, acceso modular, package not visible
**Para recordar** Usa exports para la API pública. Si una herramienta necesita reflexión profunda, limita opens al módulo que la requiere.
**Ver también** `paquetes-modulos/jpms`, `paquetes-modulos/module-path`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.7.2

#### Usa un paquete exportado y lee por reflexión uno abierto
**Clave** `exportar-y-abrir`
**Objetivo** Usa un paquete exportado y lee por reflexión uno abierto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `src/demo.app/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** module
**Módulo** `demo.app`

```java
package demo.app;

import demo.api.Inventario;
import java.lang.reflect.Field;

public class Main {
    public static void main(String[] args) throws ReflectiveOperationException {
        System.out.println(Inventario.stock());
        Class<?> tipo = Class.forName("demo.oculto.Secreto");
        Field campo = tipo.getDeclaredField("ETIQUETA");
        campo.setAccessible(true);
        System.out.println(campo.get(null));
    }
}
```

```java src/demo.app/module-info.java
module demo.app {
    requires demo.lib;
}
```

```java src/demo.lib/module-info.java
module demo.lib {
    exports demo.api;
    opens demo.oculto to demo.app;
}
```

```java src/demo.lib/demo/api/Inventario.java
package demo.api;

public final class Inventario {
    private Inventario() {}

    public static int stock() {
        return 8;
    }
}
```

```java src/demo.lib/demo/oculto/Secreto.java
package demo.oculto;

public final class Secreto {
    private static final String ETIQUETA = "interno";
}
```

```bash
javac --release 21 -encoding UTF-8 -d out --module-source-path src src/demo.app/demo/app/Main.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java
java --module-path out -m demo.app/demo.app.Main
```

**Resultado esperado** {"stdout":"8\ninterno\n","stderr":"","status":0}

#### Observa el rechazo de un import de un paquete abierto pero sin exportar
**Clave** `import-no-exportado`
**Objetivo** Observa el rechazo de un import de un paquete abierto pero sin exportar.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `src/demo.app/demo/app/ErrorAcceso.java`
**Clase principal** `demo.app.ErrorAcceso`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `diagnostico`
**Modo** module
**Módulo** `demo.app`

```java
package demo.app;

import demo.oculto.Secreto;

public class ErrorAcceso {
    public static void main(String[] args) {
        System.out.println(Secreto.class.getName());
    }
}
```

```java src/demo.app/module-info.java
module demo.app {
    requires demo.lib;
}
```

```java src/demo.lib/module-info.java
module demo.lib {
    exports demo.api;
    opens demo.oculto to demo.app;
}
```

```java src/demo.lib/demo/api/Inventario.java
package demo.api;

public final class Inventario {
    private Inventario() {}

    public static int stock() {
        return 8;
    }
}
```

```java src/demo.lib/demo/oculto/Secreto.java
package demo.oculto;

public final class Secreto {
    private static final String ETIQUETA = "interno";
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics -d out --module-source-path src src/demo.app/demo/app/ErrorAcceso.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java
```

**Resultado esperado** {"line":3,"fragment":"compiler.err.package.not.visible: demo.oculto, (compiler.misc.not.def.access.not.exported: demo.oculto, demo.lib)"}

### Module path
**Clave** `module-path`
**Definición** El module path señala las carpetas o archivos que contienen módulos. El lanzador resuelve un módulo principal y sus dependencias.
**Búsqueda** module path Java, --module-path, java -m, resolución de módulos
**Para recordar** Indica --module-path para estos módulos compilados y -m módulo/clase para elegir la entrada.
**Ver también** `paquetes-modulos/jpms`, `paquetes-modulos/classpath`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Lanza la aplicación y muestra el módulo del que procede Inventario
**Clave** `lanzar-modulo`
**Objetivo** Lanza la aplicación y muestra el módulo del que procede Inventario.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `src/demo.app/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** module
**Módulo** `demo.app`

```java
package demo.app;

import demo.api.Inventario;

public class Main {
    public static void main(String[] args) {
        System.out.println(Inventario.class.getModule().getName());
        System.out.println(Inventario.stock());
    }
}
```

```java src/demo.app/module-info.java
module demo.app {
    requires demo.lib;
}
```

```java src/demo.lib/module-info.java
module demo.lib {
    exports demo.api;
    opens demo.oculto to demo.app;
}
```

```java src/demo.lib/demo/api/Inventario.java
package demo.api;

public final class Inventario {
    private Inventario() {}

    public static int stock() {
        return 8;
    }
}
```

```java src/demo.lib/demo/oculto/Secreto.java
package demo.oculto;

public final class Secreto {
    private static final String ETIQUETA = "interno";
}
```

```bash
javac --release 21 -encoding UTF-8 -d out --module-source-path src src/demo.app/demo/app/Main.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java
java --module-path out -m demo.app/demo.app.Main
```

**Resultado esperado** {"stdout":"demo.lib\n8\n","stderr":"","status":0}

### Javadoc y javap
**Clave** `herramientas`
**Definición** Javadoc genera documentación a partir de declaraciones y comentarios. javap inspecciona clases ya compiladas, con -c para ver instrucciones de bytecode.
**Búsqueda** javadoc Java, javap -c, herramientas JDK, inspeccionar bytecode, documentar API
**Para recordar** Tras compilar, usa javap -c Main. Ejecuta javadoc -d docs Main.java para generar una página con el contrato del método.
**Ver también** `introduccion/bytecode`, `sintaxis/comentarios`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html

#### Documenta y ejecuta un método que calcula unidades
**Clave** `ejemplo`
**Objetivo** Documenta y ejecuta un método que calcula unidades.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    /**
     * Calcula las unidades de un lote de cajas de seis.
     * @param cajas cantidad de cajas
     * @return unidades totales
     */
    public static int unidades(int cajas) {
        return cajas * 6;
    }

    public static void main(String[] args) {
        System.out.println(unidades(3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"18\n","stderr":"","status":0}

## Pruebas y depuración
**Clave** `pruebas`

### Definición
**Clave** `definicion`
**Definición** Una prueba prepara una entrada, ejecuta un comportamiento y compara el resultado observado con una expectativa.
**Búsqueda** pruebas Java, prueba automatizada, entrada y expectativa, oráculo de prueba
**Para recordar** Elige expectativas observables y reproducibles. Incluye un caso normal y condiciones de frontera.
**Ver también** `pruebas/casos-limite`, `pruebas/junit`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Comprueba una función de cálculo con dos resultados esperados
**Clave** `ejemplo`
**Objetivo** Comprueba una función de cálculo con dos resultados esperados.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int unidades(int cajas) {
        return cajas * 6;
    }

    static void verificar(int esperado, int real) {
        if (real != esperado) {
            throw new AssertionError("esperado " + esperado + ", obtenido " + real);
        }
    }

    public static void main(String[] args) {
        verificar(0, unidades(0));
        verificar(18, unidades(3));
        System.out.println("2 casos correctos");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2 casos correctos\n","stderr":"","status":0}

### Errores de compilación, ejecución y lógica
**Clave** `tipos-error`
**Definición** Un error de compilación impide obtener bytecode válido. Una excepción de ejecución interrumpe un programa compilado. Un error lógico produce un resultado incorrecto aun cuando la ejecución termina.
**Búsqueda** errores Java, compilación ejecución lógica, bug, ArithmeticException
**Para recordar** Aísla la fase del fallo antes de corregirlo. Un código de salida cero todavía requiere comprobar el resultado.
**Ver también** `pruebas/diagnosticos`, `operadores/aritmeticos`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Contrasta un cociente con pérdida de decimales y una excepción en ejecución
**Clave** `ejemplo`
**Objetivo** Contrasta un cociente con pérdida de decimales y una excepción en ejecución.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int divisor = 2;
        System.out.println("cociente " + (3 / divisor));
        divisor = 0;
        try {
            System.out.println(3 / divisor);
        } catch (ArithmeticException error) {
            System.out.println("fallo en ejecución");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"cociente 1\nfallo en ejecución\n","stderr":"","status":0}

### Diagnósticos de javac
**Clave** `diagnosticos`
**Definición** javac informa el archivo y la ubicación del error de compilación. -XDrawDiagnostics expone las claves que usa el compilador.
**Búsqueda** diagnósticos javac, XDrawDiagnostics, línea de compilación, compiler.err.expected
**Para recordar** Corrige el primer error que explique el problema y vuelve a compilar. Varios mensajes pueden derivar de la misma causa.
**Ver también** `pruebas/tipos-error`, `tipos-variables/inicializacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html

#### Compila un método con la sentencia completa
**Clave** `ejemplo`
**Objetivo** Compila un método con la sentencia completa.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("compilado");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"compilado\n","stderr":"","status":0}

#### Observa el diagnóstico al omitir el punto y coma
**Clave** `falta-separador`
**Objetivo** Observa el diagnóstico al omitir el punto y coma.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorSeparador.java`
**Clase principal** `ErrorSeparador`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorSeparador {
    public static void main(String[] args) {
        System.out.println("incompleto")
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorSeparador.java
```

**Resultado esperado** {"line":3,"fragment":"compiler.err.expected: ';'"}

### assert y -ea
**Clave** `assert`
**Definición** assert comprueba una condición cuando las aserciones están habilitadas. Si falla, lanza AssertionError y puede incluir un mensaje.
**Búsqueda** assert Java, java -ea, AssertionError, habilitar aserciones
**Para recordar** Habilita las aserciones con -ea para revisar invariantes internas. Valida datos de usuarios con código que se ejecute siempre.
**Ver también** `excepciones/validacion`, `pruebas/casos-limite`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.10

#### Activa comprobaciones internas y conserva un estado válido
**Clave** `ejemplo`
**Objetivo** Activa comprobaciones internas y conserva un estado válido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** assert

```java
public class Main {
    public static void main(String[] args) {
        int stock = 3;
        assert stock >= 0 : "stock negativo";
        System.out.println(stock);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java -ea Main
```

**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}

#### Comprueba el código de salida de una aserción fallida
**Clave** `asercion-fallida`
**Objetivo** Comprueba el código de salida de una aserción fallida.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Modo** assert

```java
public class Main {
    public static void main(String[] args) {
        int stock = -1;
        assert stock >= 0 : "stock negativo";
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java -ea Main
```

**Resultado esperado** {"stdout":"","stderr":"Exception in thread \"main\" java.lang.AssertionError: stock negativo\n\tat Main.main(Main.java:4)\n","status":1}

### Casos límite y regresión
**Clave** `casos-limite`
**Definición** Los casos límite comprueban el valor exacto donde cambia una regla y los valores cercanos. Una regresión guarda la entrada que reveló un fallo anterior.
**Búsqueda** casos límite Java, prueba de regresión, frontera, off by one, verificar rangos
**Para recordar** Incluye estados vacíos, valores en el límite y al menos un valor fuera del intervalo.
**Ver también** `pruebas/parametrizadas`, `condicionales/ejercicio-clasificacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Ejercita el mínimo y el máximo de un rango de capacidad
**Clave** `ejemplo`
**Objetivo** Ejercita el mínimo y el máximo de un rango de capacidad.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int cajas : new int[]{-1, 0, 5, 6}) {
            boolean admite = cajas >= 0 && cajas <= 5;
            System.out.println(cajas + " " + admite);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-1 false\n0 true\n5 true\n6 false\n","stderr":"","status":0}

### JUnit Jupiter
**Clave** `junit`
**Definición** JUnit Jupiter define pruebas con anotaciones y aserciones. Maven y Surefire compilan el proyecto y ejecutan las pruebas en la fase test.
**Búsqueda** JUnit Jupiter, @Test Java, assertEquals, assertThrows, Maven test, Surefire
**Para recordar** Coloca las pruebas en src/test/java y JUnit en el alcance test del POM. La lógica de producción puede usar solo Java SE.
**Nota** mvn -B test debe ejecutar dos pruebas. El segundo comando ejecuta la aplicación para mostrar un caso de la misma función.
**Ver también** `pruebas/parametrizadas`, `pruebas/tdd`
**Referencia** https://docs.junit.org/5.12.2/user-guide/#writing-tests

#### Prueba el cálculo normal y el rechazo de entradas negativas
**Clave** `jupiter-cajas`
**Objetivo** Prueba el cálculo normal y el rechazo de entradas negativas.
**Requisitos** JDK 21 y Maven 3.9 o posterior. Maven descarga JUnit y los plugins fijados.
**Perfil** `java-local`
**Archivo** `src/main/java/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 21
**Dependencias** ["org.junit.jupiter:junit-jupiter:5.12.2"]
**Tipo de resultado** `salida`
**Modo** maven
**Pruebas esperadas** 2

```java
package demo.app;

public class Main {
    static int unidades(int cajas) {
        if (cajas < 0) {
            throw new IllegalArgumentException("cantidad negativa");
        }
        return Math.multiplyExact(cajas, 6);
    }

    public static void main(String[] args) {
        System.out.println(unidades(2));
    }
}
```

```text pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>org.alldoc</groupId>
    <artifactId>java-prueba-cajas</artifactId>
    <version>1.0.0</version>
    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.12.2</version>
            <scope>test</scope>
        </dependency>
    </dependencies>
    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-resources-plugin</artifactId>
                <version>3.3.1</version>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.14.1</version>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.5.6</version>
            </plugin>
        </plugins>
    </build>
</project>
```

```java src/test/java/demo/app/CajasTest.java
package demo.app;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class CajasTest {
    @Test
    void cuentaLasUnidadesDeDosCajas() {
        assertEquals(12, Main.unidades(2));
    }

    @Test
    void rechazaCajasNegativas() {
        assertThrows(IllegalArgumentException.class, () -> Main.unidades(-1));
    }
}
```

```bash
mvn -B test
java -cp target/classes demo.app.Main
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Pruebas parametrizadas
**Clave** `parametrizadas`
**Definición** Una prueba parametrizada ejecuta el mismo contrato con varios conjuntos de argumentos. CsvSource permite expresar pares de entradas y resultados en la anotación.
**Búsqueda** JUnit ParameterizedTest, CsvSource, pruebas parametrizadas Java, casos de prueba
**Para recordar** Incluye una fila por escenario. El nombre de cada invocación ayuda a localizar un fallo sin recorrer todos los valores manualmente.
**Nota** mvn -B test debe mostrar tres invocaciones correctas. El código probado está en src/main/java y el CSV de la anotación pertenece a las pruebas.
**Ver también** `pruebas/junit`, `pruebas/casos-limite`
**Referencia** https://docs.junit.org/5.12.2/user-guide/#writing-tests-parameterized-tests

#### Ejecuta el mismo contrato con tres entradas, incluido cero
**Clave** `jupiter-parametrizado`
**Objetivo** Ejecuta el mismo contrato con tres entradas, incluido cero.
**Requisitos** JDK 21 y Maven 3.9 o posterior. Maven descarga JUnit y los plugins fijados.
**Perfil** `java-local`
**Archivo** `src/main/java/demo/app/Main.java`
**Clase principal** `demo.app.Main`
**Java mínimo** 21
**Dependencias** ["org.junit.jupiter:junit-jupiter:5.12.2"]
**Tipo de resultado** `salida`
**Modo** maven
**Pruebas esperadas** 3

```java
package demo.app;

public class Main {
    static int unidades(int cajas) {
        if (cajas < 0) {
            throw new IllegalArgumentException("cantidad negativa");
        }
        return Math.multiplyExact(cajas, 6);
    }

    public static void main(String[] args) {
        System.out.println(unidades(3));
    }
}
```

```text pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>org.alldoc</groupId>
    <artifactId>java-prueba-cajas</artifactId>
    <version>1.0.0</version>
    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.12.2</version>
            <scope>test</scope>
        </dependency>
    </dependencies>
    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-resources-plugin</artifactId>
                <version>3.3.1</version>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.14.1</version>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.5.6</version>
            </plugin>
        </plugins>
    </build>
</project>
```

```java src/test/java/demo/app/CajasTest.java
package demo.app;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.assertEquals;

class CajasTest {
    @ParameterizedTest
    @CsvSource({"0,0", "1,6", "3,18"})
    void convierteCajasEnUnidades(int cajas, int total) {
        assertEquals(total, Main.unidades(cajas));
    }
}
```

```bash
mvn -B test
java -cp target/classes demo.app.Main
```

**Resultado esperado** {"stdout":"18\n","stderr":"","status":0}

### Depuración con breakpoints
**Clave** `debugging`
**Definición** Un breakpoint pausa la ejecución en un lugar elegido. Inspeccionar argumentos, variables y pasos consecutivos permite contrastar el estado con lo que esperabas.
**Búsqueda** debugging Java, jdb, breakpoint, depuración, step, variables locales
**Para recordar** Coloca el breakpoint antes de que cambie el valor que buscas. Usa un caso pequeño que reproduzca el problema.
**Nota** Para una sesión local, recompila el ejemplo con -g y abre jdb Main. Usa stop in Main.total, después run y next. Ya ejecutada la asignación, locals muestra subtotal con valor 12.
**Ver también** `pruebas/tipos-error`, `pruebas/casos-limite`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html

#### Identifica un punto en el que inspeccionar el subtotal
**Clave** `ejemplo`
**Objetivo** Identifica un punto en el que inspeccionar el subtotal.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int total(int cajas, int precio) {
        int subtotal = cajas * precio;
        int envio = 2;
        return subtotal + envio;
    }

    public static void main(String[] args) {
        System.out.println(total(2, 6));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14\n","stderr":"","status":0}

### TDD: rojo, verde, refactor
**Clave** `tdd`
**Definición** TDD parte de una prueba que falla por un requisito ausente. Una implementación mínima la hace pasar antes de refactorizar con la prueba en verde.
**Búsqueda** TDD Java, rojo verde refactor, test driven development, caso de regresión
**Para recordar** Confirma que el fallo inicial proviene del comportamiento. Conserva en verde los casos previamente resueltos durante el refactor.
**Nota** Para observar el rojo, cambia temporalmente la comparación de pedido > stock a pedido >= stock. La misma prueba pasa al restaurar el límite correcto.
**Ver también** `pruebas/casos-limite`, `pruebas/junit`
**Referencia** https://docs.junit.org/5.12.2/user-guide/#writing-tests-assertions

#### Conserva cero como resultado válido al agotar las existencias
**Clave** `ejemplo`
**Objetivo** Conserva cero como resultado válido al agotar las existencias.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int retirar(int stock, int pedido) {
        if (pedido < 0 || pedido > stock) {
            throw new IllegalArgumentException("pedido inválido");
        }
        return stock - pedido;
    }

    public static void main(String[] args) {
        int quedan = retirar(3, 3);
        if (quedan != 0) {
            throw new AssertionError("debe otorgar todo el stock disponible");
        }
        System.out.println(quedan);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\n","stderr":"","status":0}

## Fuentes

- [Especificación del lenguaje Java SE 21](https://docs.oracle.com/javase/specs/jls/se21/html/index.html)
- [API de Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)
- [Herramientas del JDK 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/index.html)
- [Guía de instalación del JDK 21](https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html)
- [Guía de JUnit 5.12.2](https://docs.junit.org/5.12.2/user-guide/)
