/** Thème Zeugnis / Abmahnung : règles du moteur et rendu des minis aux valeurs par défaut (et réponses complètes). */
import { describe, it, expect } from 'vitest';
import * as M from './index';
import { getSpec } from '../mini-specs';
describe('Zeugnis', () => {
  it('note = Leistung ; signaux quand Verhalten ou Schluss décrochent', () => {
    expect(M.zeugnisNote(2, 2, 2)).toMatchObject({ note: 2, signale: [], bagBelegt: true });
    expect(M.zeugnisNote(2, 3, 4).signale).toEqual(['verhalten', 'schluss']);
    expect(M.zeugnisNote(4, 4, 4).bagBelegt).toBe(false);
  });
  it('Abmahnung : sans menace = Ermahnung ; fait faux = attaquable', () => {
    expect(M.abmahnungPruefen({ konkret: 1, wahr: 1, pflicht: 1, warnung: 2, verhaeltnis: 1 })).toMatchObject({ ermahnung: true, angreifbar: false, halten: 4 });
    expect(M.abmahnungPruefen({ konkret: 1, wahr: 2, pflicht: 1, warnung: 1, verhaeltnis: 1 }).angreifbar).toBe(true);
  });
  it('qualifiziertes Zeugnis : éléments obligatoires manquants', () => {
    const r = M.zeugnisLuecken({ dauer: 1, art: 1, leistung: 2, verhalten: 1, unterschrift: 1, datum: 2 });
    expect(r.fehltPflicht.map((x) => x.id)).toEqual(['leistung']); expect(r.qualifiziert).toBe(false);
  });
  it('Zwischenzeugnis', () => {
    expect(M.zwischenzeugnisAnspruch(1, 1)).toBe('ja'); expect(M.zwischenzeugnisAnspruch(3, 2)).toBe('wahrscheinlich'); expect(M.zwischenzeugnisAnspruch(5, 1)).toBe('nein');
  });
  it('brouillon : pronoms accordés', () => {
    const t = M.zeugnisEntwurf({ frau: false, von: '2022-03-01', bis: '2026-12-31', leistung: 1, verhalten: 1, grund: 1, datum: (i) => i }).join(' ');
    expect(t).toContain('Er erledigte die ihm übertragenen Aufgaben stets zu unserer vollsten Zufriedenheit');
    expect(t).toContain('bedauern sein Ausscheiden'); expect(t).toContain('Zu seinen Aufgaben');
  });
});
describe('minis du thème', () => {
  for (const kind of ['abmahnung', 'zeugnisnote', 'formulierung', 'zeugnischeck', 'zwischenzeugnis', 'zeugnisentwurf']) for (const lang of ['de', 'en']) {
    it(`${kind} ${lang}`, () => {
      const s = getSpec(kind, lang);
      const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def || Number(i.options?.[0].value ?? 1)]));
      const out = JSON.stringify(s.run(v, {}));
      expect(out).not.toMatch(/NaN|undefined/);
    });
  }
});
