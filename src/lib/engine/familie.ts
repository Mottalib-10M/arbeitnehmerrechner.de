/** Thème « familie » : Elternzeit (BEEG §§ 15, 16, 18), Lohnfortzahlung et Krankmeldung (EntgFG §§ 3, 5),
 *  protection de la grossesse (MuSchG §§ 3, 17), fristlose Kündigung (BGB § 626 Abs. 2). Dates ISO, fonctions pures. */
import { addDays, addMonths, finSemaines, frist, istWerktagMoFr, naechsterWerktag, type ISO } from './dates';
import { P } from './params';

/** Elternzeit : dernier jour de la demande, début de la protection, limites des 3 et 8 ans. */
export function elternzeit(geburt: ISO, beginn: ISO) {
  const E = P.elternzeit;
  const g3 = addMonths(geburt, 12 * E.grenze_jahre);
  const bis3 = addDays(g3, -1), bis8 = addDays(addMonths(geburt, 12 * E.max_jahre), -1);
  const spaet = beginn >= g3;
  const wochen: number = spaet ? E.antrag_wochen_ab3 : E.antrag_wochen_bis3;
  return {
    spaet, wochen, bis3, bis8,
    moeglich: beginn >= geburt && beginn <= bis8,
    // Vorsichtig rückwärts gerechnet: zwischen Zugang des Antrags und Beginn liegen volle `wochen` Wochen.
    antragBis: addDays(beginn, -7 * wochen - 1),
    schutzAb: addDays(beginn, -7 * (spaet ? E.schutz_wochen_ab3 : E.schutz_wochen_bis3)),
  };
}

/** Entgeltfortzahlung : Wartezeit (§ 3 Abs. 3), six semaines, même maladie (§ 3 Abs. 1 Satz 2).
 *  AU commencée pendant la Wartezeit : six semaines pleines à partir de la fin de la Wartezeit (BAG 5 AZR 476/98). */
export function lohnfortzahlung(eintritt: ISO, beginn: ISO, vorher?: { erster: ISO; ende: ISO; tage: number }) {
  const max = 7 * P.basis.lfz_wochen;
  const wartezeitAb = addDays(eintritt, 7 * P.basis.lfz_wartezeit_wochen);
  const start = beginn < wartezeitAb ? wartezeitAb : beginn;
  const erster = vorher?.erster ?? beginn;
  const rahmenAb = addMonths(erster, P.lfz.rahmen_monate);
  const neu = !vorher || addMonths(addDays(vorher.ende, 1), P.lfz.neu_monate) <= beginn || rahmenAb <= beginn;
  const rest = neu ? max : Math.max(0, max - Math.round(vorher!.tage));
  const bis = rest > 0 ? addDays(start, rest - 1) : null;
  return { gueltig: beginn >= eintritt, wartezeitAb, inWartezeit: beginn < wartezeitAb, start, neu, rest, bis, krankengeldAb: bis ? addDays(bis, 1) : start, rahmenAb };
}

/** Attestation d'arrêt : AU de plus de 3 jours calendaires → au plus tard le jour ouvré suivant (Mo–Fr, fériés nationaux). */
export function krankmeldung(ersterTag: ISO, abErstemTag = false) {
  const vierter = addDays(ersterTag, P.krank.attest_tage);
  return { vierter, attestBis: abErstemTag ? ersterTag : naechsterWerktag(vierter) };
}

/** Protection contre le licenciement (§ 17 MuSchG) : délai d'information de 2 semaines, fin de la protection. */
export function mutterschutzKuendigung(zugang: ISO, fall: 'schwanger' | 'geburt' | 'fehlgeburt', datum: ISO, lang = false) {
  const M = P.mutterschutz;
  const vierMonate = addMonths(datum, M.kuendigung_monate);
  const schutzfrist = addDays(datum, 7 * (lang ? M.nach_wochen_lang : M.nach_wochen));
  const schutzBis = fall === 'fehlgeburt' || vierMonate >= schutzfrist ? vierMonate : schutzfrist;
  return { mitteilungBis: finSemaines(zugang, M.mitteilung_wochen), schutzBis, schutzfrist: fall === 'fehlgeburt' ? null : schutzfrist, geschuetzt: zugang <= schutzBis, klage: frist(zugang, P.frist.klage_wochen) };
}

/** Fristlose Kündigung : 2 semaines à compter de la connaissance des faits (§ 626 Abs. 2 BGB), Klagefrist en second. */
export function fristlos(kenntnis: ISO, zugang: ISO) {
  const ende = finSemaines(kenntnis, P.frist.fristlos_wochen);
  // grenzfall : arrivée après `ende` mais au plus tard le jour ouvré suivant → § 193 BGB peut jouer, on ne dit pas « zu spät ».
  return { ende, wochenende: !istWerktagMoFr(ende), rechtzeitig: zugang <= ende, grenzfall: zugang > ende && zugang <= naechsterWerktag(ende), vorKenntnis: zugang < kenntnis, klage: frist(zugang, P.frist.klage_wochen) };
}
