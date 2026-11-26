import { describe, it, expect } from 'vitest';
import * as M from './index';
import { getSpec } from '../mini-specs';
describe('urlaub', () => {
  it('Teilurlaub : cas a, b, c, plein', () => {
    expect(M.teilurlaub('2026-08-01', '2026-12-31', 20)).toMatchObject({ fall: 'a', monate: 5, tage: 8.33 });
    expect(M.teilurlaub('2022-03-01', '2026-05-15', 20)).toMatchObject({ fall: 'c', monate: 4, tage: 7 });
    expect(M.teilurlaub('2026-02-01', '2026-05-31', 20)).toMatchObject({ fall: 'b', monate: 4, tage: 7 });
    expect(M.teilurlaub('2022-03-01', '2026-09-30', 20)).toMatchObject({ fall: 'voll', tage: 20 });
    expect(M.teilurlaub('2026-02-01', '2026-12-31', 20)).toMatchObject({ fall: 'voll' });
  });
  it('minimum, Entgelt, Abgeltung', () => {
    expect(M.mindestUrlaub(5)).toBe(20); expect(M.mindestUrlaub(2)).toBe(8);
    expect(M.tagesentgelt(3500, 5)).toBeCloseTo(161.54, 2);
    expect(M.abgeltung(6, 3500, 5)).toBeCloseTo(969.23, 2);
  });
  it('Verfall', () => {
    expect(M.verfall(2026, true, 'nein')).toMatchObject({ am: '2026-12-31', uebertrag: '2027-03-31' });
    expect(M.verfall(2026, false, 'nein').verfaellt).toBe(false);
    expect(M.verfall(2026, false, 'ganz')).toMatchObject({ verfaellt: true, am: '2028-03-31' });
    expect(M.verfall(2026, false, 'spaeter').verfaellt).toBe(false);
  });
  it('Bildungsurlaub', () => {
    expect(M.bildungsurlaub('NW', 5, '2027-03-01')).toMatchObject({ tage: 5, antragBis: '2027-01-18', wartezeit: 6 });
    expect(M.bildungsurlaub('SN', 5, '2026-10-01').gesetz).toBe(false);
    expect(M.bildungsurlaub('SN', 5, '2027-03-01')).toMatchObject({ tage: 3, antragWochen: 12 });
    expect(M.bildungsurlaub('BY', 5, '2027-03-01').gesetz).toBe(false);
  });
  it('Sonderurlaub', () => {
    expect(M.sonderurlaubTod('tvoed', 'elternteil').tage).toBe(2);
    expect(M.sonderurlaubTod('tvl', 'geschwister').tage).toBe(0);
    expect(M.sonderurlaubTod('tvoed', 'lebensgefaehrte').tage).toBe(2);
    expect(M.sonderurlaubTod('tvl', 'lebensgefaehrte').tage).toBe(0);
    expect(M.sonderurlaubTod('gesetz', 'kind').tage).toBeNull();
  });
  it('minis sans NaN', () => {
    for (const k of ['teilurlaub', 'urlaubMinijob', 'resturlaub', 'verfall', 'bildungsurlaub', 'sonderurlaub']) for (const lang of ['de', 'en']) {
      const s = getSpec(k, lang); const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def || Number(i.options?.[0]?.value ?? 0)]));
      expect(JSON.stringify(s.run(v)), k).not.toMatch(/NaN|undefined/);
    }
  });
});
