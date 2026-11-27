// Sonderurlaub : ce que dit § 29 TVöD (Lesefassung BMI, ÄndTV Nr. 22 du 6.4.2025) et TV-L (gesetze-bayern.de), lus le 2026-11-27.
// Abs. 1 Buchst. b : « zwei Arbeitstage » au décès du conjoint, d'un enfant, d'un parent (TVöD : aussi Lebensgefährte).
// Abs. 3 Satz 1 : « Der Arbeitgeber kann in sonstigen dringenden Fällen … bis zu drei Arbeitstagen gewähren » :
// une faculté, pour les AUTRES cas ; le texte ne dit pas qu'elle s'ajoute aux deux jours.
import { describe, it, expect } from 'vitest';
import { getSpec } from '../src/lib/mini-specs';
const texte = (regime: number, wer: number, l = 'de') => { const o = getSpec('sonderurlaub', l).run({ regime, wer }, { regime: true, wer: true })!; return { o, t: JSON.stringify(o) }; };
describe('Sonderurlaub (§ 29 TVöD / TV-L)', () => {
  it('2 Tage für Ehepartner, Kind, Elternteil : pas de jours « zusätzlich » de l’Abs. 3', () => {
    for (const regime of [2, 3]) for (const wer of [1, 3, 4]) for (const l of ['de', 'en']) {
      const { o, t } = texte(regime, wer, l);
      expect(o.reponse).toMatch(/\b2\b/);
      expect(o.ton).toBe('favorable');
      expect(t).not.toMatch(/zusätzlich|on top|bis zu 3|up to 3/);
    }
  });
  it('autres proches : « kann », bis zu 3 Arbeitstage, kein Anspruch', () => {
    for (const regime of [2, 3]) for (const wer of [5, 6, 7]) {
      const { o } = texte(regime, wer);
      expect(o.reponse).toMatch(/Kein fester Anspruch/);
      expect(o.head.join(' ')).toMatch(/kann der Arbeitgeber.*kein Anspruch.*bis zu 3 Arbeitstage/);
      expect(o.ton).toBe('attention');
    }
  });
  it('Lebensgefährte : TVöD 2 Tage, TV-L kein fester Anspruch', () => {
    expect(texte(2, 2).o.reponse).toMatch(/\b2\b/);
    expect(texte(3, 2).o.reponse).toMatch(/Kein fester Anspruch/);
  });
});
