import {fresh} from './state.js';
export const RESTART_WARNING='Möchtet ihr das Weihnachtsabenteuer wirklich von vorne beginnen? Euer bisheriger Spielfortschritt geht dabei verloren.';
export function restartedState(previous){
 const next=fresh();next.settings=structuredClone(previous.settings);return next;
}
