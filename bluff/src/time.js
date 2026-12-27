// How long each event is shown, in seconds. The host waits this long; the table plays the same numbers.
export const TURN = 30, WIN = 10, BOT_AFTER = 20, INTRO = 6.4;
export const T = { card: 3.4, deal: 2.1, shake: 2.7, play: 1.7, bid: 1.7, call: 1.4, flip: .45, hold: 3.4, cup: 1.05, sum: 2.6, take: 1.5, wait: 2.6, click: 1.7, bang: 3.6, grab: 1.0, gulp: 1.5, sip: 1.4, poison: 3.4 };
export function dur(e, mode) {
  switch (e.e) {
    case 'deal': return mode === 'deck' ? (e.round === 1 ? INTRO : 0) + T.card + T.deal : T.shake;
    case 'play': return T.play; case 'bid': return T.bid; case 'call': return T.call;
    case 'reveal': return e.cards ? e.cards.length * T.flip + .5 + T.hold : Object.keys(e.hands).length * T.cup + T.sum;
    case 'shot': return T.take + T.wait + (e.dead ? T.bang : T.click);
    case 'drink': return T.grab + T.gulp + (e.dead ? T.poison : T.sip);
    case 'end': return WIN; default: return 0;
  }
}
