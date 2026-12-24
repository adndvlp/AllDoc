---
titulo: Compartir un libro
orden: 38
busqueda: [share workbook, compartir Excel, puede editar, puede ver, copiar vínculo, quitar acceso, guardar en OneDrive]
ensena: compartir-libro
terminos: [Puede editar, Puede ver]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion, analisis-de-datos/excel/archivos-colaboracion-y-proteccion/contrasena-de-apertura]
referencia: https://support.microsoft.com/es-es/excel/get-started/share-your-excel-workbook-with-others
---

## Qué aprenderás

A dejar entrar a otras personas en un libro guardado en la nube, y a decidir qué puede hacer cada una.

## Para qué sirve

Leo pagó la gasolina y debe corregirla él mismo. Eva solo quiere mirar cuánto le toca. Ana no quiere mandar copias por correo, porque ya vio lo que pasa.

## Idea intuitiva

A tu hermana le das una llave de tu casa: entra, riega las plantas y mueve lo que haga falta. A un amigo lo recibes de visita: mira, pero no toca nada. La casa es la misma para los dos.

```datos
tablas:
  - nombre: 'tu casa'
    columnas: ['quién', 'mira', 'cambia']
    filas: [['tu hermana', 'sí', 'sí'], ['tu amigo', 'sí', 'no']]
    resaltar: {columnas: [cambia]}
descripcion: En tu casa, tu hermana mira y cambia cosas. Tu amigo mira, pero no cambia nada.
```

## Definición precisa

Compartir (Share) un libro es darle a otra persona acceso a tu archivo de la nube. No recibe una copia, sino un vínculo (link): una dirección de internet que abre tu libro. No es el vínculo que une dos libros con una fórmula, aunque se llame igual. Para cada persona eliges un permiso:

- **Puede editar** (Can edit): lee y cambia el libro.
- **Puede ver** (Can view): solo lo lee.

El permiso se puede cambiar o quitar cuando quieras. El cuadro Compartir tiene una lista con las personas y los vínculos que dan acceso, y ahí se cambia. En algunas versiones hay que pulsar antes el botón para administrar el acceso (Administrar acceso, Manage access).

## Ejemplo [1] · Un libro para tres

Hace falta internet y una cuenta de Microsoft, que es gratis. Si no la tienes, lee los pasos y contesta las preguntas: no necesitas haberlo hecho. Si no hay con quién probar, usa otras direcciones de correo tuyas, y abre los vínculos en una ventana privada del navegador. En una ventana normal, Excel reconoce tu cuenta, la de Ana, y te deja escribir siempre.

1. Abre viaje.xlsx y pide guardar una copia (Archivo > Guardar como). Esta vez elige OneDrive - Personal. Si no aparece, inicia sesión con tu cuenta en esa misma página, o créala ahí.
2. Escribe el nombre viaje-compartido y guarda:

```interfaz
app: excel-guardar-como
resaltar: [carpeta]
valores:
  carpeta: 'OneDrive - Personal'
  nombre-de-archivo: 'viaje-compartido'
  tipo: 'Libro de Excel'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta, resaltada, es OneDrive - Personal. El nombre de archivo es viaje-compartido y el tipo es Libro de Excel.
```

Ese es el libro de la nube. viaje.xlsx se queda en tu computadora, como estaba.

3. Pulsa Compartir, arriba a la derecha de la ventana. Si sale una lista, elige otra vez Compartir.
4. Escribe el correo de Leo. Al lado, elige Puede editar, y añade un mensaje. Mira también a quién abre el vínculo: si dice Cualquiera (Anyone), haz clic ahí y elige que entren solo las personas que escribas. Pulsa Enviar (Send):

```interfaz
app: excel-compartir
resaltar: permiso
valores:
  barra-de-titulo: 'Compartir viaje-compartido'
  personas: 'Leo'
  permiso: ['Puede editar', 'Puede ver']
  mensaje: 'Corrige tu gasolina, por favor.'
elegir: {permiso: 'Puede editar'}
descripcion: 'El cuadro Compartir del libro viaje-compartido. En las personas está Leo. En el permiso, resaltado, está elegido Puede editar; la otra opción es Puede ver. El mensaje dice: Corrige tu gasolina, por favor. Abajo están los botones Copiar vínculo y Enviar.'
```

El cuadro cambia un poco según la versión, y puede tener más permisos en la lista.

5. Repite los pasos 3 y 4 con Eva, y elige Puede ver.

### Resultado

```datos
tablas:
  - nombre: 'viaje-compartido.xlsx'
    columnas: ['quién', 'lee', 'cambia']
    filas: [['Ana, la dueña', 'sí', 'sí'], ['Leo', 'sí', 'sí'], ['Eva', 'sí', 'no'], ['otra persona', 'no', 'no']]
descripcion: Quién entra en viaje-compartido.xlsx. Ana, la dueña, lee y cambia. Leo lee y cambia. Eva lee y no cambia. Otra persona ni lee ni cambia.
```

A Leo y a Eva les llega un correo con el vínculo. Los dos abren el mismo libro, con el total en 324. Si Eva trata de escribir, Excel no la deja.

## Comprueba

Imagina que Leo ya corrigió la gasolina y que Ana quiere que desde hoy solo pueda mirar. ¿Tiene que mandarle otro archivo? ¿Qué hace Ana, paso a paso?

### Respuesta

No. El libro es el mismo, y el vínculo de Leo también. Ana abre el cuadro Compartir, busca a Leo en la lista de quienes tienen acceso y cambia Puede editar por Puede ver.

## Error frecuente

Pegar en un grupo grande un vínculo que sirve para cualquiera. A los pocos días, el total cambió y nadie sabe quién fue.

Un vínculo puede abrir a cualquiera o solo a algunas personas:

```datos
tablas:
  - nombre: 'a quién abre'
    columnas: ['opción', 'entra']
    filas: [['Cualquiera', 'quien lo reciba'], ['Solo personas', 'las que elijas']]
    resaltar: {filas: [1]}
descripcion: Dos opciones. Con Cualquiera, resaltada, entra quien reciba el vínculo. Con Solo personas, entran las que elijas.
```

El nombre de la segunda cambia según la versión.

Con Cualquiera y Puede editar, basta con que alguien reenvíe el vínculo para que un desconocido cambie el libro, sin decir su nombre.

Quita ese vínculo en la lista del cuadro Compartir. Después invita a cada persona por su correo.

## Para recordar

Da a cada quien el permiso más pequeño que le sirva.

## Ejercicio

Un club de lectura lleva sus libros en lecturas.xlsx, guardado en la nube de Rosa.

```datos
tablas:
  - nombre: 'el club'
    columnas: ['quién', 'qué hace']
    filas: [['Rosa', 'es la dueña'], ['Iván', 'anota las fechas'], ['Marta', 'mira la lista'], ['Luis', 'mira la lista']]
descripcion: Rosa es la dueña del libro. Iván anota las fechas. Marta y Luis solo miran la lista.
```

1. ¿Qué permiso les da Rosa a los otros tres?
2. Luis guarda una copia de lecturas.xlsx en su computadora. Una semana después, Rosa le quita el acceso. ¿Qué puede leer Luis ahora?
3. Marta quiere corregir un título. ¿Qué dos caminos tiene?

### Solución

1. Iván, Puede editar. Marta y Luis, Puede ver.
2. La copia, con lo que había ese día. El libro de Rosa, ya no: quitar el acceso no borra lo que alguien guardó.
3. Avisar a Rosa o a Iván para que lo corrijan, o pedirle a Rosa que cambie su permiso a Puede editar.
