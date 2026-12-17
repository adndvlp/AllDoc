---
titulo: Reactivos y salidas
orden: 20
busqueda:
  - reactivity
  - reactive
  - renderPlot
  - renderTable
plantilla: curso
---

## Explicación

`reactive()` define un cálculo que se puede reutilizar en múltiples salidas; `renderPlot()` y `renderTable()` generan salidas visibles.

## Ejemplo [1] · Definir una salida de tabla filtrada

```r
ui <- shiny::fluidPage(shiny::numericInput("minimo", "Mínimo", 200), shiny::tableOutput("tabla"))
server <- function(input, output) {
  datos <- shiny::reactive(pedidos |> filter(monto >= input$minimo))
  output$tabla <- shiny::renderTable(datos())
}
app <- shiny::shinyApp(ui, server)
```

El filtro depende de una entrada. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Al iniciar app con runApp, aparecen pedidos 102 y 103; al variar mínimo cambia la tabla.

## Para recordar

Invoca un valor reactivo como función dentro del contexto reactivo.
