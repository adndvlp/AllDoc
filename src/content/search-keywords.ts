import {keywords} from './generated/keywords.ts';
import {concepts,type ConceptId} from './concepts.ts';
import {rustKeywords} from './rust-search-keywords.ts';
import {asmKeywords} from './asm-search-keywords.ts';
import {asmArmKeywords} from './asm-arm-search-keywords.ts';
import {cKeywords} from './c-search-keywords.ts';
import {cppKeywords} from './cpp-search-keywords.ts';
import {csharpKeywords} from './csharp-search-keywords.ts';
import {goKeywords} from './go-search-keywords.ts';
import {javaKeywords} from './java-search-keywords.ts';

const legacy:Readonly<Record<string,readonly string[]>> = {
  'analisis-de-datos/sql/select': ['elegir', 'seleccionar', 'columnas', 'mostrar', 'consultar', 'tabla', 'from', 'origen', 'asterisco', 'todas', 'varias', 'coma', 'especificas', 'productos', 'nombre', 'precio', 'negocio'],
  'analisis-de-datos/sql/where': ['filtrar', 'filtro', 'condicion', 'condición', 'mayor', 'igual', 'filas', 'precio', 'productos'],
  'analisis-de-datos/sql/order-by': ['ordenar', 'orden', 'ascendente', 'descendente', 'asc', 'desc', 'precio', 'barato', 'caro'],
  'analisis-de-datos/sql/limit': ['limitar', 'maximo', 'máximo', 'cantidad', 'primeros', 'cinco', 'tres', '5', '3', 'filas', 'productos'],
  'analisis-de-datos/sql/comentarios': ['comentario', 'comentarios', 'notas', 'anotar', 'documentar', 'guiones', 'bloque', 'linea', 'línea', '--', '/*', '*/'],
  'analisis-de-datos/pandas/dataframe': ['crear', 'tabla', 'pandas', 'python', 'dataframe', 'columnas', 'filas', 'listas', 'productos', 'datos'],
};
// Nombres equivalentes llevan a la misma identidad, favorito y sesión SQL.
const sqlAliases:Readonly<Record<string,readonly string[]>>={
 'text-functions/length':['LENGTH','CHAR_LENGTH','CHARACTER_LENGTH','LEN'],
 'text-functions/substring':['SUBSTR','SUBSTRING'],
 'text-functions/concat':['CONCAT','concatenar'],
 'aggregation/string-aggregate':['GROUP_CONCAT','STRING_AGG','LISTAGG'],
 'insert/ignore':['INSERT OR IGNORE','INSERT IGNORE','ON CONFLICT','DO NOTHING'],
 'insert/replace':['INSERT OR REPLACE','REPLACE INTO'],
 'create-table/primary-key':['IDENTITY','AUTO_INCREMENT','GENERATED ALWAYS','autoincremento'],
 'alter-table/rename-column':['sp_rename','RENAME COLUMN'],
 'alter-table/rename-table':['sp_rename','RENAME TABLE'],
 'indexes/consultar':['pg_indexes','sys.indexes','USER_INDEXES','information_schema.statistics'],
 'except/equivalentes':['MINUS','EXCEPT'],
 'transactions/begin':['START TRANSACTION','BEGIN TRANSACTION'],
};
export const searchKeywords = Object.fromEntries(concepts.map(concept => [concept.id,
  keywords[concept.id] ?? legacy[concept.id]
    ?? rustKeywords[concept.id] ?? asmKeywords[concept.id] ?? asmArmKeywords[concept.id] ?? cKeywords[concept.id] ?? cppKeywords[concept.id]
    ?? csharpKeywords[concept.id] ?? goKeywords[concept.id] ?? javaKeywords[concept.id]
    ?? [concept.title, concept.label, concept.description,
    ...(sqlAliases[concept.id.replace('analisis-de-datos/sql/', '')] ?? [])],
])) as Record<ConceptId, readonly string[]>;
