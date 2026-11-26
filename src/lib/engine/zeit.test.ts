import { describe, it, expect } from 'vitest';
import * as M from './index';
import { getSpec } from '../mini-specs';
describe('zeit', () => {
  it('Betriebsrat § 9 et § 38', () => {
    expect([4, 5, 20, 21, 51, 101, 1000, 7001, 9000, 9001, 12001].map(M.brMitglieder)).toEqual([0, 1, 1, 3, 5, 7, 13, 35, 35, 37, 39]);
    expect([199, 200, 501, 10000, 10001, 12001].map(M.brFreistellungen)).toEqual([0, 1, 2, 12, 13, 14]);
  });
  it('ArbZG', () => {
    expect([6, 6.5, 9, 9.5].map(M.pauseMin)).toEqual([0, 30, 30, 45]);
    expect(M.arbeitstag(9.5, 30, 5, 11)).toMatchObject({ pauseOk: false, tag: 'ausgleich', woche: 47.5, ruheOk: true });
    expect(M.arbeitstag(11, 45, 5, 10)).toMatchObject({ tag: 'verboten', ruheOk: false });
  });
  it('Überstunden § 3b', () => {
    const r = M.ueberstunden(10, 60, 0.5, 'nacht');
    expect(r.summe).toBe(900); expect(r.steuerfrei).toBe(125);
    expect(M.ueberstunden(10, 20, 0.25, 'normal').steuerfrei).toBe(0);
    expect(M.stundenlohn(3500, 40)).toBeCloseTo(20.19, 2);
  });
  it('minis sans NaN', () => {
    for (const k of ['arbeitszeit', 'ueberstunden', 'betriebsrat', 'probezeit', 'minijobKuendigung']) for (const lang of ['de', 'en']) {
      const s = getSpec(k, lang); const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def || Number(i.options?.[0]?.value ?? 0)]));
      expect(JSON.stringify(s.run(v)), k).not.toMatch(/NaN|undefined/);
    }
  });
});
