'use strict';

/**
 * Generates waveforms ahead of time for the books on the Continue-listening
 * shelf, so the ones you're most likely to resume already have theirs (see
 * waveform.js for what a waveform is and why it isn't made for every book).
 *
 * Deliberately timid: one book at a time, only while `isIdle()` says nobody
 * is using the computer and nothing else is working the drive, and always
 * giving way to a waveform the user is actually waiting for (waveform.js
 * preempts background jobs). Everything it needs is passed in, so the
 * decisions here can be tested without Electron or ffmpeg.
 */

// Same cap and rules as the renderer's renderContinueShelf()/bookStatus().
const SHELF_LIMIT = 15;
const STARTED_SECONDS = 30;

function isInProgress(p) {
  return Boolean(p) && !(p.finishedOverride ?? p.finished) && p.position > STARTED_SECONDS;
}

/** The Continue-listening shelf's books, most recently played first. */
function continueListening(books, progress) {
  return books
    .filter((b) => isInProgress(progress[b.id]))
    .sort((a, b) => (progress[b.id].updatedAt ?? 0) - (progress[a.id].updatedAt ?? 0))
    .slice(0, SHELF_LIMIT);
}

/**
 * `request(book, onDone)` starts one background job and returns whether it
 * did; `onDone(bookId, ok, cancelled)` reports how it ended.
 */
function createPrefetcher({ getBooks, getProgress, hasWaveform, isIdle, request }) {
  let running = false;
  // A missing or undecodable file would otherwise be retried on every tick.
  // Per session only: a reconnected drive gets another go next launch.
  const failed = new Set();

  function tick() {
    if (running || !isIdle()) return;
    const book = continueListening(getBooks(), getProgress())
      .find((b) => !failed.has(b.id) && !hasWaveform(b.id));
    if (!book) return;
    running = true;
    const started = request(book, (id, ok, cancelled) => {
      running = false;
      if (ok) tick();
      else if (!cancelled) failed.add(id);
    });
    if (!started) running = false;
  }

  return { tick };
}

module.exports = { SHELF_LIMIT, continueListening, createPrefetcher };
