import {composeCatalog} from './compose.ts';
import {legacy} from './legacy/index.ts';
import {markdownCatalog} from './generated/catalog.ts';

export const contentIndex = composeCatalog(legacy, markdownCatalog);
