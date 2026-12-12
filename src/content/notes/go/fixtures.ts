// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const goFixtures: Readonly<Record<string, string | readonly number[]>> = {
  "datos/entrada.txt": "4\n7\n",
  "datos/productos.json": "[\n  {\n    \"id\": 1,\n    \"nombre\": \"Café\",\n    \"categoria\": \"bebidas\",\n    \"stock\": 4,\n    \"precio_centavos\": 2500\n  },\n  {\n    \"id\": 2,\n    \"nombre\": \"Té\",\n    \"categoria\": \"bebidas\",\n    \"stock\": 0,\n    \"precio_centavos\": 1800\n  },\n  {\n    \"id\": 3,\n    \"nombre\": \"Pan\",\n    \"categoria\": \"alimentos\",\n    \"stock\": 7,\n    \"precio_centavos\": 1200\n  },\n  {\n    \"id\": 4,\n    \"nombre\": \"Agua\",\n    \"categoria\": \"bebidas\",\n    \"stock\": 4,\n    \"precio_centavos\": 1000\n  },\n  {\n    \"id\": 5,\n    \"nombre\": \"Café descafeinado\",\n    \"categoria\": \"bebidas\",\n    \"stock\": 1,\n    \"precio_centavos\": 2600\n  }\n]\n",
  "datos/productos.csv": "id,nombre,categoria,stock,precio_centavos\n1,Café,bebidas,4,2500\n2,Té,bebidas,0,1800\n3,Pan,alimentos,7,1200\n4,Agua,bebidas,4,1000\n5,Café descafeinado,bebidas,1,2600\n",
  "datos/productos-invalido.json": "[{\"id\":3,\"nombre\":\"Pan\",}]\n",
  "datos/productos-invalido.csv": "id,nombre,categoria,stock,precio_centavos\n3,Pan,alimentos\n"
};
