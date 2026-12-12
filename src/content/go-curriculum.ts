// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const goCurriculum = [
  {
    "key": "fundamentos",
    "label": "Fundamentos",
    "children": [
      {
        "id": "lenguajes/go/fundamentos/definicion",
        "label": "Definición",
        "description": "Go es un lenguaje compilado y de tipado estático. La función `main` del paquete `main` inicia un programa ejecutable."
      }
    ]
  },
  {
    "key": "slices",
    "label": "Slices",
    "children": [
      {
        "id": "lenguajes/go/slices/definicion",
        "label": "Definición",
        "description": "Un slice describe un tramo de un array. `len` cuenta los elementos visibles y `cap` indica cuántos caben desde el primer elemento del tramo hasta el final del array subyacente, salvo que el slicing haya reducido ese límite."
      },
      {
        "id": "lenguajes/go/slices/append",
        "label": "append",
        "description": "`append` agrega elementos al final de un slice y devuelve el slice con la longitud actualizada."
      }
    ]
  }
];
