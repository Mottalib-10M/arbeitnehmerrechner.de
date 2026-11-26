/** Site (2026-11-26, premier passage navigateur) : spec stable d'un rendu à l'autre ; jour du calcul = build puis lecteur. */
import { expect, it } from 'vitest';
import { getSpec } from '../src/lib/mini-specs';
import { BUILD_TODAY, heute, jourDuLecteur } from '../src/lib/today';

it('getSpec rend le même objet tant que le jour ne change pas', () => {
  expect(getSpec('rechte', 'de')).toBe(getSpec('rechte', 'de'));
  expect(getSpec('rechte', 'en')).not.toBe(getSpec('rechte', 'de'));
});
it('jour du calcul : celui du build, puis celui du lecteur', () => {
  expect(heute()).toBe(BUILD_TODAY);
  expect(jourDuLecteur()).toBe(heute() !== BUILD_TODAY);
  expect(heute()).toMatch(/^\d{4}-\d\d-\d\d$/);
});
