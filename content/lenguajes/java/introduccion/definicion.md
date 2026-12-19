---
ensena: java
terminos: [Java]
referencia: https://docs.oracle.com/javase/specs/jls/se21/html/jls-1.html
---

## Qué aprenderás

A reconocer qué es Java y a seguir los dos pasos que convierten un texto en un programa que funciona.

## Para qué sirve

Quieres que la computadora muestre un saludo. No entiende frases como «saluda». Necesita instrucciones exactas, escritas en un lenguaje que sepa traducir. Java es uno de esos lenguajes.

## Idea intuitiva

Un programa es una lista de instrucciones para la computadora. En Java se escribe como texto, en un archivo con extensión .java. Ese texto es el **código fuente**.

El texto no funciona tal cual. Pasa por dos pasos:

```diagrama
tipo: flujo
nodos:
  - {id: fuente, rotulo: Main.java · el texto que escribes}
  - {id: clase, rotulo: Main.class · la traducción}
  - {id: salida, rotulo: "Hola, Java · en la terminal"}
flechas:
  - [fuente, clase, javac compila (traduce)]
  - [clase, salida, java ejecuta (pone en marcha)]
descripcion: Main.java es el texto que escribes. La orden javac lo compila, es decir, lo traduce, y crea Main.class. La orden java ejecuta Main.class y la terminal muestra Hola, Java.
```

**Compilar** es traducir; **ejecutar**, poner en marcha lo traducido. Las dos órdenes, javac y java, se escriben en la **terminal**: una ventana donde escribes una orden y pulsas la tecla Entrar (Enter), en lugar de hacer clic.

java en minúscula es la orden; Java con mayúscula, el lenguaje.

## Definición precisa

Java es un lenguaje de programación de propósito general: sirve para programas de muchos tipos. javac compila el código fuente al formato de Main.class, que ejecuta la máquina virtual de Java: un programa que sigue esas instrucciones en tu computadora. La orden java la pone en marcha.

## Ejemplo [ejemplo] · Mostrar un saludo

Por ahora, solo lee. Para ejecutarlo necesitas el JDK, las herramientas que traen javac y java, un editor y la terminal preparada. Los verás más adelante.

Este programa va en Main.java, dentro de una **carpeta**: un lugar que agrupa archivos, como un cajón con sobres. El programa tiene tres partes clave; el resto se explica después:

1. `public class Main` da nombre al programa: Main, la parte elegida de Main.java.
2. `main`, en minúscula, marca el punto de partida: el programa empieza ahí.
3. `System.out.println("Hola, Java");` muestra el texto entre comillas.

```receta
clave: ejemplo
```

### Resultado

El signo $ lo pone la terminal: no lo escribes.

`--release 21` pide las reglas de Java 21. `-encoding UTF-8` dice cómo están guardadas las letras, para que la ñ y los acentos lleguen bien.

javac no muestra nada si todo va bien, pero la carpeta cambia:

```diagrama
tipo: contenedor
nodos:
  - {id: carpeta, rotulo: Carpeta del ejemplo}
  - {id: fuente, rotulo: Main.java · lo escribiste tú, dentro: carpeta}
  - {id: clase, rotulo: Main.class · lo creó javac, dentro: carpeta}
descripcion: Después de compilar, la carpeta del ejemplo tiene dos archivos. Main.java, que escribiste tú, y Main.class, que creó javac.
```

A java se le da Main, sin .class.

## Comprueba

Quieres que el saludo diga otra cosa. ¿Cambias Main.java o Main.class?

### Respuesta

Main.java. Main.class es la traducción: javac la vuelve a crear cada vez que compilas.

## Error frecuente

Guardar el código con otro nombre, como Saludo.java o main.java, con minúscula. javac se detiene y no crea Main.class:

```terminal
lineas:
  - escribe: javac --release 21 -encoding UTF-8 Saludo.java
  - muestra: "Saludo.java:1: error: class Main is public, should be declared in a file named Main.java"
  - muestra: "public class Main {"
  - muestra: "       ^"
  - muestra: 1 error
descripcion: Escribes la orden javac para Saludo.java. La terminal muestra un error en la línea 1. Dice que Main debe guardarse en un archivo llamado Main.java.
```

En inglés, el mensaje dice: error en la línea 1; Main es pública (public) y debe ir en un archivo llamado Main.java. Guarda el código otra vez como Main.java, con M mayúscula, y compila de nuevo.

## Para recordar

El código fuente es texto en un archivo .java.

javac compila y crea el .class. java lo ejecuta.

El nombre tras public class y el del archivo coinciden, mayúsculas incluidas.

## Ejercicio

Quieres que el programa muestre Hola, Ana. ¿Qué cambiarías, qué órdenes escribirías y qué aparecería?

### Solución

Cambiarías solo el texto entre comillas: `System.out.println("Hola, Ana");`. Guardarías Main.java y escribirías las dos órdenes completas del ejemplo: primero la de javac y después java Main. Aparecería Hola, Ana.
