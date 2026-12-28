/* One drawing per project, 60 by 48: one unit is one dot. White is a full dot, grey a small one,
   black is empty and amber is the accent. */
const svg = (shapes) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="48" viewBox="0 0 60 48" shape-rendering="crispEdges">${shapes}</svg>`)}`;
const rect = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const GREY = '#8a8a8a';
const VOID = '#000';
const AMBER = '#ffb81c';

const qr = ['1110111', '1010101', '1110111', '0001000', '1110101', '1010010', '1110101'];

export const projectArt = {
  archive: {
    label: 'Dot drawing of a thesis page with a QR code and a search bar',
    src: svg([
      rect(27, 4, 26, 40, VOID), rect(27, 4, 26, 1), rect(27, 43, 26, 1), rect(27, 4, 1, 40), rect(52, 4, 1, 40),
      ...qr.flatMap((row, y) => [...row].map((on, x) => (on === '1' ? rect(33 + x * 2, 8 + y * 2, 2, 2) : ''))),
      rect(32, 27, 16, 1, GREY), rect(32, 30, 16, 1, GREY), rect(32, 33, 13, 1, GREY), rect(32, 36, 16, 1, GREY), rect(32, 39, 9, 1, GREY),
      rect(4, 21, 27, 13, VOID), rect(5, 22, 25, 1, AMBER), rect(5, 32, 25, 1, AMBER), rect(4, 23, 1, 9, AMBER), rect(30, 23, 1, 9, AMBER),
      rect(8, 24, 3, 1, AMBER), rect(7, 25, 1, 3, AMBER), rect(11, 25, 1, 3, AMBER), rect(8, 28, 3, 1, AMBER), rect(12, 29, 1, 1, AMBER), rect(13, 30, 1, 1, AMBER),
      rect(17, 27, 10, 1, AMBER),
    ].join('')),
  },
  route: {
    label: 'Dot drawing of a street map with a route from start to destination',
    src: svg([
      rect(0, 0, 60, 48, VOID),
      ...[4, 16, 28, 40].map((y) => rect(0, y, 60, 2, GREY)), ...[6, 20, 34, 48].map((x) => rect(x, 0, 2, 48, GREY)),
      rect(6, 40, 16, 2, AMBER), rect(20, 28, 2, 14, AMBER), rect(20, 28, 16, 2, AMBER), rect(34, 16, 2, 14, AMBER), rect(34, 16, 16, 2, AMBER),
      rect(4, 39, 6, 4), rect(5, 38, 4, 6),
      rect(45, 4, 8, 7), rect(46, 3, 6, 9), rect(47, 12, 4, 2), rect(48, 14, 2, 3), rect(48, 6, 2, 3, VOID),
    ].join('')),
  },
  store: {
    label: 'Dot drawing of a shopping bag with a price tag',
    src: svg([
      rect(24, 5, 12, 2), rect(22, 7, 2, 10), rect(36, 7, 2, 10),
      '<path d="M14 15h32l3 28H11z" fill="#fff"/>',
      rect(22, 18, 2, 3, VOID), rect(36, 18, 2, 3, VOID),
      rect(36, 28, 15, 10, VOID), rect(37, 29, 14, 8, AMBER), rect(39, 32, 2, 2, VOID), rect(43, 31, 6, 1, VOID), rect(43, 34, 4, 1, VOID),
    ].join('')),
  },
  school: {
    label: 'Dot drawing of a school building with a flag',
    src: svg([
      rect(29, 2, 1, 11), rect(30, 2, 8, 5, AMBER),
      '<path d="M30 11l12 9v23H18V20z" fill="#fff"/>',
      rect(5, 24, 12, 19, GREY), rect(43, 24, 12, 19, GREY),
      ...[7, 12, 45, 50].flatMap((x) => [27, 34].map((y) => rect(x, y, 3, 4, VOID))),
      rect(28, 19, 4, 4, VOID), rect(27, 33, 6, 10, VOID), rect(21, 28, 4, 4, VOID), rect(35, 28, 4, 4, VOID),
      rect(3, 43, 54, 2),
    ].join('')),
  },
};
