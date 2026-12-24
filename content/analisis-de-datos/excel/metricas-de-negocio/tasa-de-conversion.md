---
titulo: Conversión
orden: 85
busqueda: [conversion rate, tasa de conversión, embudo de ventas, funnel]
ensena: tasa-de-conversion
terminos: [tasa de conversión, tasas de conversión]
requiere: [analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio]
referencia: https://learn.microsoft.com/es-es/power-bi/visuals/power-bi-visualization-funnel-charts
---

## Qué aprenderás

A medir qué parte de las personas pasa de un paso al siguiente.

## Para qué sirve

200 personas entran en tu tienda por internet y solo 10 compran. Quieres vender más, pero no sabes por dónde empezar. Primero necesitas ver en qué paso se va la gente.

## Idea intuitiva

Organizas un partido. Avisas a 20 amigos, contestan 10 y vienen 5. En cada paso se queda la mitad.

```diagrama
tipo: flujo
nodos:
  - {id: avisas, rotulo: Avisas a 20}
  - {id: contestan, rotulo: Contestan 10}
  - {id: vienen, rotulo: Vienen 5}
flechas:
  - [avisas, contestan, 50 %]
  - [contestan, vienen, 50 %]
descripcion: De 20 amigos avisados contestan 10, la mitad. De esos 10 vienen 5, otra vez la mitad.
```

De los 20 del principio vinieron 5, el 25 %.

## Definición precisa

La **tasa de conversión** (conversion rate) es la parte de un grupo que da un paso. Se dividen las personas que lo dieron entre las que podían darlo.

Cuando hay varios pasos seguidos, se calcula de dos maneras:

- Sobre el paso anterior: dice en qué paso se pierde una parte mayor de la gente.
- Sobre el primer paso: dice cuántos de los que empezaron llegan hasta ahí.

Por eso, junto a cada tasa hay que decir sobre qué grupo se calculó.

## Ejemplo [1] · De entrar a comprar

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla, con datos inventados. «Eligen algo» son las personas que ponen algo en su cesta de la compra.

```hoja
datos: [[paso, personas, tasa], [entran, 200, ''], [eligen algo, 40, ''], [compran, 10, ''], [en total, '', '']]
pestana: Hoja1
mostrar: A1:C5
seleccionar: C3
descripcion: Una hoja con tres columnas desde A1, paso, personas y tasa. Entran 200 personas, eligen algo 40 y compran 10. La última fila se llama en total. La columna tasa está vacía.
```

2. En C3 escribe `=B3/B2`, las personas de este paso entre las del anterior, y pulsa Entrar. Sale 0.2.
3. Vuelve a seleccionar C3 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta C4. La copia es `=B4/B3`.
4. En C5 escribe `=B4/B2`, las del último paso entre las del primero, y pulsa Entrar.
5. Selecciona C3:C5 y pulsa el botón % de la cinta (pestaña Inicio, Home).

### Resultado

```hoja
datos: [[paso, personas, tasa], [entran, 200, ''], [eligen algo, 40, 20%], [compran, 10, 25%], [en total, '', 5%]]
pestana: Hoja1
mostrar: A1:C5
seleccionar: C3:C5
descripcion: La columna tasa muestra 20% en eligen algo, 25% en compran y 5% en total. Son 40 de 200 personas, 10 de 40 y 10 de 200.
```

- De cada 100 personas que entran, eligen algo 20.
- De cada 100 que eligen algo, compran 25.
- De cada 100 que entran, compran 5.

Donde más gente se pierde es entre entrar y elegir algo: se van 160 personas de 200. Es un buen sitio para empezar a mejorar.

## Comprueba

Haces el pago más fácil. Siguen entrando 200 personas y 40 eligen algo, pero ahora compran 20. ¿Qué dos porcentajes cambian y cuánto valen?

### Respuesta

El de compran sube a 20 ÷ 40 = 50 %. El de en total sube a 20 ÷ 200 = 10 %. El de eligen algo sigue en 20 %.

## Error frecuente

Dividir entre visitas en lugar de personas, sin decirlo. Esas 200 personas entraron varias veces y sumaron 800 visitas. Las 10 compras son el 5 % de las personas, pero el 1.25 % de las visitas: 10 ÷ 800. Si un mes usas una cuenta y al siguiente la otra, parecerá que las compras se hundieron, y solo cambió el divisor.

## Para recordar

Cuando te den una tasa, pregunta primero: ¿de qué grupo?

## Ejercicio

Una empresa busca personal. 500 personas leen el anuncio, 200 se apuntan, 20 hacen la entrevista y 15 consiguen el trabajo. Calcula la tasa de cada paso sobre el anterior y la del último sobre el primero. ¿Qué paso deja pasar a una parte menor de la gente? ¿Es también el que pierde a más personas?

Puedes hacerlo en la misma hoja: deja una fila vacía y empieza en A7. Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

- Apuntarse: 200 ÷ 500 = 40 %.
- Hacer la entrevista: 20 ÷ 200 = 10 %.
- Conseguir el trabajo: 15 ÷ 20 = 75 %.
- Del anuncio al trabajo: 15 ÷ 500 = 3 %.

El paso que deja pasar a una parte menor es la entrevista, con un 10 %. El que pierde a más personas es el primero: se van 300, frente a las 180 que se quedan sin entrevista.
