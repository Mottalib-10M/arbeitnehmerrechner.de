import { describe, it, expect } from 'vitest';
import * as M from './index';
import { getSpec } from '../mini-specs';
describe('familie', () => {
  it('Elternzeit : 7 Wochen vor dem 3. Geburtstag, 13 Wochen danach', () => {
    expect(M.elternzeit('2026-03-15', '2027-01-04')).toMatchObject({ spaet: false, wochen: 7, antragBis: '2026-11-15', schutzAb: '2026-11-09', bis3: '2029-03-14', bis8: '2034-03-14', moeglich: true });
    expect(M.elternzeit('2026-03-15', '2029-06-01')).toMatchObject({ spaet: true, wochen: 13, antragBis: '2029-03-01', schutzAb: '2029-02-23' });
    expect(M.elternzeit('2026-03-15', '2034-03-15').moeglich).toBe(false);
  });
  it('Lohnfortzahlung : Wartezeit, sechs Wochen, dieselbe Krankheit', () => {
    expect(M.lohnfortzahlung('2026-11-01', '2026-11-10')).toMatchObject({ inWartezeit: true, wartezeitAb: '2026-11-29', start: '2026-11-29', bis: '2027-01-09' });
    expect(M.lohnfortzahlung('2022-03-01', '2026-12-01')).toMatchObject({ bis: '2027-01-11', krankengeldAb: '2027-01-12' });
    expect(M.lohnfortzahlung('2022-03-01', '2026-12-01', { erster: '2026-09-01', ende: '2026-09-20', tage: 20 })).toMatchObject({ neu: false, rest: 22, bis: '2026-12-22', rahmenAb: '2027-09-01' });
    expect(M.lohnfortzahlung('2022-03-01', '2026-12-01', { erster: '2026-03-01', ende: '2026-05-31', tage: 42 })).toMatchObject({ neu: true, rest: 42 });
    expect(M.lohnfortzahlung('2022-03-01', '2026-12-01', { erster: '2026-09-01', ende: '2026-10-12', tage: 42 })).toMatchObject({ rest: 0, bis: null });
  });
  it('Krankmeldung : Attest am Arbeitstag nach dem dritten Kalendertag', () => {
    expect(M.krankmeldung('2026-11-30').attestBis).toBe('2026-12-03');
    expect(M.krankmeldung('2026-12-04').attestBis).toBe('2026-12-07');
    expect(M.krankmeldung('2026-12-23').attestBis).toBe('2026-12-28');
    expect(M.krankmeldung('2026-12-04', true).attestBis).toBe('2026-12-04');
  });
  it('Mutterschutz : zwei Wochen Mitteilung, vier Monate nach der Entbindung', () => {
    expect(M.mutterschutzKuendigung('2026-12-01', 'geburt', '2026-10-10')).toMatchObject({ mitteilungBis: '2026-12-15', schutzBis: '2027-02-10', schutzfrist: '2026-12-05', geschuetzt: true });
    expect(M.mutterschutzKuendigung('2027-03-01', 'fehlgeburt', '2026-10-10')).toMatchObject({ schutzBis: '2027-02-10', geschuetzt: false, schutzfrist: null });
    expect(M.mutterschutzKuendigung('2026-12-01', 'geburt', '2026-10-10', true).schutzfrist).toBe('2027-01-02');
  });
  it('Fristlose Kündigung : zwei Wochen ab Kenntnis', () => {
    expect(M.fristlos('2026-11-20', '2026-12-01')).toMatchObject({ ende: '2026-12-04', rechtzeitig: true, wochenende: false });
    expect(M.fristlos('2026-11-21', '2026-12-07')).toMatchObject({ ende: '2026-12-05', rechtzeitig: false, wochenende: true, grenzfall: true });
    expect(M.fristlos('2026-11-21', '2026-12-08')).toMatchObject({ rechtzeitig: false, grenzfall: false });
    expect(M.fristlos('2026-11-20', '2026-12-01').klage.ende).toBe('2026-12-22');
  });
  it('mini-simulateurs : ni NaN ni undefined', () => {
    for (const k of ['elternzeit', 'lohnfortzahlung', 'krankmeldung', 'mutterschutzKuendigung', 'fristlos']) for (const lang of ['de', 'en'] as const) {
      const s = getSpec(k, lang);
      for (const pick of [0, 1, 2]) {
        const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.options ? Number(i.options[Math.min(pick, i.options.length - 1)].value) : i.def]));
        expect(JSON.stringify(s.run(v)), `${k} ${lang} ${pick}`).not.toMatch(/NaN|undefined|Invalid/);
      }
      expect(JSON.stringify(s.run(Object.fromEntries(s.inputs.map((i) => [i.id, i.def]))))).not.toMatch(/NaN|undefined|Invalid/);
    }
  });
});
