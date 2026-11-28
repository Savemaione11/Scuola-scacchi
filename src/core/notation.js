/* Notazione italiana dei pezzi: R D T A C */
const IT={K:'R',Q:'D',R:'T',B:'A',N:'C'};
export const it=san=>san.replace(/[KQRBN]/g,m=>IT[m]);
