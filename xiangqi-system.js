export const XQ_CONFIG = Object.freeze({
  cols: 9,
  rows: 10,
  cellSpacing: 40.5,
  padding: 21,
  viewBoxW: 21 * 2 + 8 * 40.5, // 366
  viewBoxH: 21 * 2 + 9 * 40.5, // 406.5
  pieceDiameter: 37.5,
});

export const XQ_PIECES = Object.freeze({
  general:  { zh: { r: '帅', b: '将' }, vi: 'TƯỚNG' },
  advisor:  { zh: { r: '仕', b: '士' }, vi: 'SĨ' },
  elephant: { zh: { r: '相', b: '象' }, vi: 'TƯỢNG' },
  horse:    { zh: { r: '傌', b: '馬' }, vi: 'MÃ' },
  rook:     { zh: { r: '俥', b: '車' }, vi: 'XE' },
  cannon:   { zh: { r: '炮', b: '砲' }, vi: 'PHÁO' },
  pawn:     { zh: { r: '兵', b: '卒' }, vi: 'TỐT' },
});

// 14 standard star marker intersections (4 cannons + 10 pawns)
export const XQ_STAR_MARKERS = Object.freeze([
  // 4 Cannons
  { col: 1, row: 2 }, { col: 7, row: 2 },
  { col: 1, row: 7 }, { col: 7, row: 7 },
  // 5 Black Pawns
  { col: 0, row: 3 }, { col: 2, row: 3 }, { col: 4, row: 3 }, { col: 6, row: 3 }, { col: 8, row: 3 },
  // 5 Red Pawns
  { col: 0, row: 6 }, { col: 2, row: 6 }, { col: 4, row: 6 }, { col: 6, row: 6 }, { col: 8, row: 6 },
]);

// 32 standard opening pieces
export const XQ_INITIAL_SETUP = Object.freeze([
  // Black (rows 0-3)
  { id: 'b-r-1', side: 'black', type: 'rook', col: 0, row: 0 },
  { id: 'b-h-1', side: 'black', type: 'horse', col: 1, row: 0 },
  { id: 'b-e-1', side: 'black', type: 'elephant', col: 2, row: 0 },
  { id: 'b-a-1', side: 'black', type: 'advisor', col: 3, row: 0 },
  { id: 'b-g-1', side: 'black', type: 'general', col: 4, row: 0 },
  { id: 'b-a-2', side: 'black', type: 'advisor', col: 5, row: 0 },
  { id: 'b-e-2', side: 'black', type: 'elephant', col: 6, row: 0 },
  { id: 'b-h-2', side: 'black', type: 'horse', col: 7, row: 0 },
  { id: 'b-r-2', side: 'black', type: 'rook', col: 8, row: 0 },
  { id: 'b-c-1', side: 'black', type: 'cannon', col: 1, row: 2 },
  { id: 'b-c-2', side: 'black', type: 'cannon', col: 7, row: 2 },
  { id: 'b-p-1', side: 'black', type: 'pawn', col: 0, row: 3 },
  { id: 'b-p-2', side: 'black', type: 'pawn', col: 2, row: 3 },
  { id: 'b-p-3', side: 'black', type: 'pawn', col: 4, row: 3 },
  { id: 'b-p-4', side: 'black', type: 'pawn', col: 6, row: 3 },
  { id: 'b-p-5', side: 'black', type: 'pawn', col: 8, row: 3 },
  // Red (rows 6-9)
  { id: 'r-p-1', side: 'red', type: 'pawn', col: 0, row: 6 },
  { id: 'r-p-2', side: 'red', type: 'pawn', col: 2, row: 6 },
  { id: 'r-p-3', side: 'red', type: 'pawn', col: 4, row: 6 },
  { id: 'r-p-4', side: 'red', type: 'pawn', col: 6, row: 6 },
  { id: 'r-p-5', side: 'red', type: 'pawn', col: 8, row: 6 },
  { id: 'r-c-1', side: 'red', type: 'cannon', col: 1, row: 7 },
  { id: 'r-c-2', side: 'red', type: 'cannon', col: 7, row: 7 },
  { id: 'r-r-1', side: 'red', type: 'rook', col: 0, row: 9 },
  { id: 'r-h-1', side: 'red', type: 'horse', col: 1, row: 9 },
  { id: 'r-e-1', side: 'red', type: 'elephant', col: 2, row: 9 },
  { id: 'r-a-1', side: 'red', type: 'advisor', col: 3, row: 9 },
  { id: 'r-g-1', side: 'red', type: 'general', col: 4, row: 9 },
  { id: 'r-a-2', side: 'red', type: 'advisor', col: 5, row: 9 },
  { id: 'r-e-2', side: 'red', type: 'elephant', col: 6, row: 9 },
  { id: 'r-h-2', side: 'red', type: 'horse', col: 7, row: 9 },
  { id: 'r-r-2', side: 'red', type: 'rook', col: 8, row: 9 },
]);

export function gridToCoords(col, row) {
  return {
    x: XQ_CONFIG.padding + col * XQ_CONFIG.cellSpacing,
    y: XQ_CONFIG.padding + row * XQ_CONFIG.cellSpacing,
  };
}

function renderStarMarker(col, row) {
  const { x, y } = gridToCoords(col, row);
  const g = 3.2;  // gap from intersection
  const l = 6.2;  // arm length
  const parts = [];
  if (col > 0) {
    parts.push(`M ${x - g - l} ${y - g} H ${x - g} V ${y - g - l}`);
    parts.push(`M ${x - g - l} ${y + g} H ${x - g} V ${y + g + l}`);
  }
  if (col < XQ_CONFIG.cols - 1) {
    parts.push(`M ${x + g + l} ${y - g} H ${x + g} V ${y - g - l}`);
    parts.push(`M ${x + g + l} ${y + g} H ${x + g} V ${y + g + l}`);
  }
  return `<path d="${parts.join(' ')}" />`;
}

export function renderBoardSVG() {
  const { cols, rows, cellSpacing, padding, viewBoxW, viewBoxH } = XQ_CONFIG;
  const x0 = padding;
  const y0 = padding;
  const x1 = padding + (cols - 1) * cellSpacing;
  const y1 = padding + (rows - 1) * cellSpacing;

  const hLines = Array.from({ length: rows }, (_, r) => {
    const y = y0 + r * cellSpacing;
    return `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/>`;
  }).join('');

  const vLines = Array.from({ length: cols }, (_, c) => {
    const x = x0 + c * cellSpacing;
    if (c === 0 || c === cols - 1) {
      return `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/>`;
    }
    return `
      <line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 4 * cellSpacing}"/>
      <line x1="${x}" y1="${y0 + 5 * cellSpacing}" x2="${x}" y2="${y1}"/>
    `;
  }).join('');

  const palaces = `
    <line x1="${x0 + 3 * cellSpacing}" y1="${y0}" x2="${x0 + 5 * cellSpacing}" y2="${y0 + 2 * cellSpacing}"/>
    <line x1="${x0 + 5 * cellSpacing}" y1="${y0}" x2="${x0 + 3 * cellSpacing}" y2="${y0 + 2 * cellSpacing}"/>
    <line x1="${x0 + 3 * cellSpacing}" y1="${y0 + 7 * cellSpacing}" x2="${x0 + 5 * cellSpacing}" y2="${y0 + 9 * cellSpacing}"/>
    <line x1="${x0 + 5 * cellSpacing}" y1="${y0 + 7 * cellSpacing}" x2="${x0 + 3 * cellSpacing}" y2="${y0 + 9 * cellSpacing}"/>
  `;

  const stars = XQ_STAR_MARKERS.map(({ col, row }) => renderStarMarker(col, row)).join('');
  const riverY = y0 + 4.5 * cellSpacing;

  return `
    <svg class="xq-board-svg" viewBox="0 0 ${viewBoxW} ${viewBoxH}" role="img" aria-label="Xiangqi Board">
      <g stroke="var(--xq-board-ink)" stroke-width="1.35" fill="none">
        ${hLines}
        ${vLines}
        ${palaces}
      </g>
      <g stroke="var(--xq-board-ink)" stroke-width="1.25" fill="none" stroke-linecap="square">
        ${stars}
      </g>
      <text x="${x0 + 2 * cellSpacing}" y="${riverY}" class="xq-river-zh" text-anchor="middle" dominant-baseline="central">楚河</text>
      <text x="${x0 + 6 * cellSpacing}" y="${riverY}" class="xq-river-zh" text-anchor="middle" dominant-baseline="central">漢界</text>
      <text x="${x0 + 2 * cellSpacing}" y="${riverY}" class="xq-river-vi" text-anchor="middle" dominant-baseline="central">SỞ HÀ</text>
      <text x="${x0 + 6 * cellSpacing}" y="${riverY}" class="xq-river-vi" text-anchor="middle" dominant-baseline="central">HÁN GIỚI</text>
    </svg>
  `;
}

export function renderOverlaySVG({
  legalMoves = [],
  lastMove = null,
  selectedPos = null,
  checkPos = null,
  capturePos = null,
} = {}) {
  const { viewBoxW, viewBoxH } = XQ_CONFIG;

  const lastMoveMarkup = lastMove
    ? [lastMove.from, lastMove.to].map((pt) => {
        const { x, y } = gridToCoords(pt.col, pt.row);
        return `<rect class="xq-ov-last-move" x="${x - 18}" y="${y - 18}" width="36" height="36" rx="6"/>`;
      }).join('')
    : '';

  const selectedMarkup = selectedPos
    ? (() => {
        const { x, y } = gridToCoords(selectedPos.col, selectedPos.row);
        return `<circle class="xq-ov-selected" cx="${x}" cy="${y}" r="20"/>`;
      })()
    : '';

  const checkMarkup = checkPos
    ? (() => {
        const { x, y } = gridToCoords(checkPos.col, checkPos.row);
        return `<circle class="xq-ov-check" cx="${x}" cy="${y}" r="21"/>`;
      })()
    : '';

  const captureMarkup = capturePos
    ? (() => {
        const { x, y } = gridToCoords(capturePos.col, capturePos.row);
        return `<circle class="xq-ov-capture" cx="${x}" cy="${y}" r="20"/>`;
      })()
    : '';

  const legalMarkup = legalMoves.map((m) => {
    const { x, y } = gridToCoords(m.col, m.row);
    return m.capture
      ? `<circle class="xq-ov-legal-ring" cx="${x}" cy="${y}" r="19"/>`
      : `<circle class="xq-ov-legal-dot" cx="${x}" cy="${y}" r="5.5"/>`;
  }).join('');

  return `
    <svg class="xq-overlay-svg" viewBox="0 0 ${viewBoxW} ${viewBoxH}" aria-hidden="true">
      <g class="xq-layer-last-move">${lastMoveMarkup}</g>
      <g class="xq-layer-selected">${selectedMarkup}</g>
      <g class="xq-layer-check">${checkMarkup}</g>
      <g class="xq-layer-capture">${captureMarkup}</g>
      <g class="xq-layer-legal">${legalMarkup}</g>
    </svg>
  `;
}

export function createPieceElement({ id, side, type, col, row }) {
  const { x, y } = gridToCoords(col, row);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `xq-piece xq-piece--${side}`;
  btn.dataset.pieceId = id;
  btn.dataset.col = String(col);
  btn.dataset.row = String(row);
  btn.style.left = `${(x / XQ_CONFIG.viewBoxW) * 100}%`;
  btn.style.top = `${(y / XQ_CONFIG.viewBoxH) * 100}%`;

  const prefix = side === 'red' ? 'r' : 'b';
  btn.innerHTML = `
    <svg class="xq-piece-svg" viewBox="0 0 100 100">
      <use href="#xq-piece-base"/>
      <use class="xq-glyph-zh" href="#xq-glyph-${prefix}-${type}-zh"/>
      <use class="xq-glyph-vi" href="#xq-glyph-${prefix}-${type}-vi"/>
    </svg>
  `;
  return btn;
}

export function setLanguage(rootEl, lang) {
  rootEl.dataset.xqLang = lang === 'vi' ? 'vi' : 'zh';
}

export function setPieceState(pieceEl, { selected = false, check = false, captureFlash = false }) {
  pieceEl.classList.toggle('is-selected', selected);
  pieceEl.classList.toggle('is-check', check);
  pieceEl.classList.toggle('is-capture-flash', captureFlash);
}
