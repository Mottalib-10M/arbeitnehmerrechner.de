/** Question Oui/Non en boutons, sans réponse d'avance (`choisir`). Fichier ignoré par le registre (préfixe « _ »). */
import type { MiniInput } from '../mini-types';
import { T, type L } from './_kit';
export const jaNein = (l: L, id: string, label: string, help?: string): MiniInput => ({ id, label, def: 0, choisir: label, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein', 'No') }], ...(help ? { help } : {}) });
