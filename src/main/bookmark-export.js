'use strict';

/**
 * Turns one book's bookmarks into Markdown (to read) or CSV (to sort and
 * filter). Pure text building; main.js owns the save dialog and the file.
 */

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(total % 60)}` : `${m}:${pad(total % 60)}`;
}

/** Same rule as the renderer's chapterAt(), so both name the same chapter. */
function chapterTitleAt(chapters, position) {
  if (!chapters?.length) return '';
  for (let i = chapters.length - 1; i >= 0; i -= 1) {
    if (position >= chapters[i].start - 0.25) return chapters[i].title ?? '';
  }
  return chapters[0].title ?? '';
}

/** In book order, without the automatic "Last stop" marker: it's a resume point, not a note. */
function exportable(bookmarks) {
  return (bookmarks ?? []).filter((b) => !b.auto).sort((a, b) => a.position - b.position);
}

const oneLine = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();
// Characters that would turn a title into formatting, a link or HTML.
const escapeMd = (text) => oneLine(text).replace(/[\\`*_[\]<>#|]/g, '\\$&');

function toMarkdown(book, bookmarks) {
  const lines = [`# ${escapeMd(book.title)}`, ''];
  if (book.author) lines.push(`by ${escapeMd(book.author)}`, '');
  for (const bm of exportable(bookmarks)) {
    const label = oneLine(bm.label);
    const chapter = oneLine(chapterTitleAt(book.chapters, bm.position));
    lines.push(`## ${formatTime(bm.position)}${label ? ` - ${escapeMd(label)}` : ''}`, '');
    // A bookmark's label defaults to its chapter title; don't say it twice.
    if (chapter && chapter !== label) lines.push(`*${escapeMd(chapter)}*`, '');
    // Notes are the user's own writing: kept as typed, Markdown included.
    const note = String(bm.note ?? '').trim();
    if (note) lines.push(...note.split(/\r?\n/).map((l) => (l ? `> ${l}` : '>')), '');
  }
  return `${lines.join('\n').trimEnd()}\n`;
}

/**
 * A cell starting with one of these is run as a formula by Excel and others.
 * Chapter titles come from downloaded files, so they get the usual leading
 * apostrophe, as do notes such as "- buy this" that would show as an error.
 */
function csvCell(value) {
  let text = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(book, bookmarks) {
  const rows = [['Position', 'Seconds', 'Chapter', 'Label', 'Note', 'Created']];
  for (const bm of exportable(bookmarks)) {
    const created = new Date(bm.createdAt ?? NaN);
    rows.push([
      formatTime(bm.position), Math.floor(bm.position), chapterTitleAt(book.chapters, bm.position),
      bm.label, bm.note, Number.isNaN(created.getTime()) ? '' : created.toISOString(),
    ]);
  }
  // The byte order mark is what makes Excel read the file as UTF-8.
  return `\uFEFF${rows.map((r) => r.map(csvCell).join(',')).join('\r\n')}\r\n`;
}

module.exports = { exportable, toMarkdown, toCsv };
