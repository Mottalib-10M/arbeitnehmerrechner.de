/** Moteur commun : délais (§§ 187, 188 BGB, § 222 ZPO), barèmes GKG/RVG (exemples de la loi), § 622 BGB, KSchG. */
import { describe, it, expect } from 'vitest';
import * as M from './index';
describe('dates', () => {
  it('Pâques et jours fériés communs', () => {
    expect(M.ostern(2026)).toBe('2026-04-05'); expect(M.ostern(2027)).toBe('2027-03-28');
    expect(M.feiertageBund(2026)).toEqual(['2026-01-01', '2026-04-03', '2026-04-06', '2026-05-01', '2026-05-14', '2026-05-25', '2026-10-03', '2026-12-25', '2026-12-26']);
  });
  it('Klagefrist : même jour de semaine, report au jour ouvré', () => {
    expect(M.frist('2026-12-01', 3)).toEqual({ roh: '2026-12-22', ende: '2026-12-22', verschoben: false });
    expect(M.frist('2026-12-05', 3)).toEqual({ roh: '2026-12-26', ende: '2026-12-28', verschoben: true });
  });
  it('mois : dernier jour quand le quantième manque (§ 188 Abs. 3)', () => {
    expect(M.addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(M.moisPleins('2022-03-01', '2026-12-01')).toBe(57);
  });
});
describe('barèmes', () => {
  it('GKG et RVG : valeurs de l’annexe 2 (10 000 € et 13 000 €)', () => {
    expect(M.gkg(10000)).toBe(283); expect(M.gkg(13000)).toBe(313.5); expect(M.gkg(500)).toBe(40);
    expect(M.rvg(10000)).toBe(652); expect(M.rvg(13000)).toBe(707); expect(M.rvg(500)).toBe(51.5);
  });
  it('coût de l’exemple (3 500 €/mois)', () => {
    const u = M.klagekosten(3500, 'urteil'), v = M.klagekosten(3500, 'vergleich');
    expect(u.streitwert).toBe(10500); expect(u.gericht).toBe(627); expect(v.gericht).toBe(0);
    expect(u.verfahren).toBe(919.1); expect(u.termin).toBe(848.4); expect(u.pauschale).toBe(20);
    expect(u.anwalt).toBeCloseTo(2127.13, 2); expect(v.einigung).toBe(707);
  });
});
describe('§ 622 BGB', () => {
  it('4 semaines au 15 ou à la fin du mois', () => {
    expect(M.grundfristEnde('2026-01-03')).toBe('2026-01-31');
    expect(M.grundfristEnde('2026-01-04')).toBe('2026-02-15');
  });
  it('Probezeit : 2 semaines ; ancienneté : mois à la fin du mois', () => {
    expect(M.kuendigungsEnde('2026-01-15', '2026-03-10', 'ag', 6)).toMatchObject({ ende: '2026-03-24', regel: 'probe' });
    expect(M.kuendigungsEnde('2022-03-01', '2026-12-01', 'ag', 6)).toMatchObject({ ende: '2027-01-31', regel: 'staffel', monate: 1 });
    expect(M.kuendigungsEnde('2022-03-01', '2026-12-01', 'an', 6)).toMatchObject({ ende: '2026-12-31', regel: 'grund' });
  });
});
describe('KSchG', () => {
  it('effectif pondéré et seuils', () => {
    expect(M.effectif(8, 2, 2)).toBe(10.5);
    expect(M.kschgGilt(10.5, '2022-03-01', '2026-12-01').gilt).toBe(true);
    expect(M.kschgGilt(10, '2022-03-01', '2026-12-01').gilt).toBe(false);
    expect(M.kschgGilt(25, '2026-08-01', '2026-12-01').wartezeit).toBe(false);
  });
  it('§ 1a : fraction > 6 mois arrondie à l’année ; § 10 plafonds', () => {
    expect(M.abfindung1a(3500, 57)).toEqual({ jahre: 5, betrag: 8750 });
    expect(M.abfindung1a(3500, 54)).toEqual({ jahre: 4, betrag: 7000 });
    expect(M.abfindungDeckel(56, 21)).toBe(18); expect(M.abfindungDeckel(52, 10)).toBe(12);
  });
});

import { WEITER } from '../minis/_kit';
import { route } from '../../i18n/routes';
describe('étape suivante sous le résultat', () => {
  it('chaque chemin en dur est une vraie route', () => {
    for (const [id, [de, en]] of Object.entries(WEITER)) { expect(route(id, 'de')).toBe(de); expect(route(id, 'en')).toBe(en); }
  });
});
